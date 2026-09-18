#!/usr/bin/env python3
"""
HUURS STUDIO - Local PWA & Video Streaming Server
=================================================
High-performance, multi-threaded local web server configured specifically for:
1. PWA offline caching & Service Worker registration
2. Smooth HTML5 Video/Audio streaming with HTTP 206 Partial Content (Byte Range requests)
3. Instant seeking and fast playback for all 720p HD Master Videos and Shorts

Features:
- Multi-threaded (ThreadingHTTPServer) for concurrent asset & media streaming
- RFC 7233 HTTP Byte-Range support (Accept-Ranges: bytes, 206 Partial Content)
- Fast-start MP4 streaming with zero buffering stalls
- Correct PWA MIME types (manifest.json, sw.js, wasm, svg)
- 'Service-Worker-Allowed: /' header
- Clean console status with direct clickable URLs
"""

import os
import sys
import argparse
import urllib.parse
from http import HTTPStatus
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT_DIR = "/mnt/AI/ag/Campaign"

class RangeFileWrapper:
    """Wrapper around a file-like object to send only a specified byte range."""
    def __init__(self, file_obj, length):
        self.file_obj = file_obj
        self.remaining = length

    def read(self, size=-1):
        if self.remaining <= 0:
            return b""
        if size < 0 or size > self.remaining:
            size = self.remaining
        chunk = self.file_obj.read(size)
        self.remaining -= len(chunk)
        return chunk

    def close(self):
        if self.file_obj:
            self.file_obj.close()

class PWARangeHTTPRequestHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    extensions_map = SimpleHTTPRequestHandler.extensions_map.copy()
    extensions_map.update({
        '.json': 'application/json',
        '.webmanifest': 'application/manifest+json',
        '.js': 'application/javascript',
        '.mjs': 'application/javascript',
        '.wasm': 'application/wasm',
        '.svg': 'image/svg+xml',
        '.webp': 'image/webp',
        '.mp4': 'video/mp4',
        '.mp3': 'audio/mpeg',
        '.vtt': 'text/vtt',
        '.srt': 'text/plain',
    })

    def end_headers(self):
        # Enable CORS for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Range, Content-Type, Accept, Origin')
        self.send_header('Access-Control-Expose-Headers', 'Content-Range, Content-Length, Accept-Ranges')
        
        # PWA Service Worker headers
        if self.path.endswith('sw.js'):
            self.send_header('Service-Worker-Allowed', '/')
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.send_header('Content-Type', 'application/javascript; charset=utf-8')
        elif self.path.endswith('manifest.json'):
            self.send_header('Content-Type', 'application/manifest+json; charset=utf-8')
        elif self.path.endswith('.html'):
            self.send_header('Cache-Control', 'no-cache')
            
        super().end_headers()

    def send_head(self):
        """Custom send_head implementing RFC 7233 Byte Range requests for media streaming."""
        path = self.translate_path(self.path)
        f = None
        if os.path.isdir(path):
            parts = urllib.parse.urlsplit(self.path)
            if not parts.path.endswith('/'):
                self.send_response(HTTPStatus.MOVED_PERMANENTLY)
                new_parts = (parts[0], parts[1], parts[2] + '/', parts[3], parts[4])
                self.send_header("Location", urllib.parse.urlunsplit(new_parts))
                self.end_headers()
                return None
            for index in "index.html", "index.htm", "START_HERE.html":
                index_path = os.path.join(path, index)
                if os.path.exists(index_path):
                    path = index_path
                    break
            else:
                return self.list_directory(path)

        ctype = self.guess_type(path)
        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return None

        try:
            fs = os.fstat(f.fileno())
            total_size = fs[6]
            range_header = self.headers.get('Range')

            # Handle Byte-Range requests (Essential for Chrome / Safari / Edge video playback)
            if range_header and range_header.startswith('bytes='):
                try:
                    range_spec = range_header.split('=', 1)[1].strip()
                    parts = range_spec.split('-')
                    start = int(parts[0]) if parts[0] else 0
                    end = int(parts[1]) if len(parts) > 1 and parts[1] else total_size - 1

                    if start >= total_size:
                        self.send_error(HTTPStatus.RANGE_NOT_SATISFIABLE)
                        self.send_header('Content-Range', f'bytes */{total_size}')
                        self.end_headers()
                        f.close()
                        return None

                    if end >= total_size:
                        end = total_size - 1

                    content_length = end - start + 1
                    f.seek(start)

                    self.send_response(HTTPStatus.PARTIAL_CONTENT)
                    self.send_header('Content-Type', ctype)
                    self.send_header('Content-Range', f'bytes {start}-{end}/{total_size}')
                    self.send_header('Content-Length', str(content_length))
                    self.send_header('Accept-Ranges', 'bytes')
                    self.end_headers()
                    return RangeFileWrapper(f, content_length)
                except Exception:
                    pass

            # Standard full file request
            self.send_response(HTTPStatus.OK)
            self.send_header('Content-Type', ctype)
            self.send_header('Content-Length', str(total_size))
            self.send_header('Accept-Ranges', 'bytes')
            self.end_headers()
            return f
        except Exception:
            if f:
                f.close()
            raise

    def copyfile(self, source, outputfile):
        """Silently handle client disconnects (BrokenPipe / ConnectionReset) during media chunk streaming."""
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_OPTIONS(self):
        self.send_response(HTTPStatus.NO_CONTENT)
        self.end_headers()

    def log_message(self, format, *args):
        # Filter normal 200/206/304 logs to keep console clean
        status = str(args[1]) if len(args) > 1 else ""
        if status.startswith("4") or status.startswith("5"):
            sys.stderr.write(f"[HTTP {status}] {args[0]}\n")

def run(port=8181, directory=ROOT_DIR):
    os.chdir(directory)
    server_address = ('0.0.0.0', port)
    ThreadingHTTPServer.allow_reuse_address = True
    httpd = ThreadingHTTPServer(server_address, PWARangeHTTPRequestHandler)
    httpd.daemon_threads = True
    print("=" * 72)
    print("      HUURS STUDIO - PWA & VIDEO STREAMING REVIEW SERVER")
    print("=" * 72)
    print(f"Serving directory : {directory}")
    print(f"Listening on      : http://0.0.0.0:{port}")
    print("-" * 72)
    print("REVIEW LINKS FOR BROWSER:")
    print(f"  ▶ Master Campaign PWA Portal    : http://localhost:{port}/")
    print(f"  ▶ Dedicated Video Theater (40)  : http://localhost:{port}/theater.html")
    print(f"  ▶ Master PWA App Entrypoint     : http://localhost:{port}/START_HERE.html")
    print(f"  ▶ Paid All-Access Offline Vault : http://localhost:{port}/paid_userlocal_package/START_HERE.html")
    print(f"  ▶ 114 Surahs Master Reader      : http://localhost:{port}/12_PRODUCTS/reader.html")
    print(f"  ▶ Episode 40 Master Video (16:9): http://localhost:{port}/10_VIDEO/renders/QURAN-COMEBACK-EP40-FULL-MASTER.mp4")
    print(f"  ▶ Episode 40 Short Video (9:16) : http://localhost:{port}/10_VIDEO/renders/QURAN-COMEBACK-EP40-SHORT-001A.mp4")
    print("-" * 72)
    print("STREAMING & PWA CAPABILITIES ACTIVE:")
    print("  ✓ RFC 7233 HTTP Byte-Range requests (206 Partial Content) ENABLED")
    print("  ✓ Multi-threaded parallel chunk streaming (ThreadingHTTPServer)")
    print("  ✓ Full browser seeking & fast-start playback for all 40 episodes")
    print("  ✓ Service Worker (sw.js) & Web App Manifest (manifest.json)")
    print("=" * 72)
    sys.stdout.flush()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
        httpd.server_close()

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Huurs Studio Local PWA & Video Streaming Server")
    parser.add_argument("--port", type=int, default=8181, help="Port to bind (default: 8181)")
    parser.add_argument("--dir", type=str, default=ROOT_DIR, help="Directory to serve (default: workspace root)")
    args = parser.parse_args()
    run(port=args.port, directory=args.dir)
