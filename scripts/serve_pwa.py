#!/usr/bin/env python3
"""
HUURS STUDIO - Local PWA Review Server
======================================
High-performance local web server configured specifically for PWA review,
Service Worker caching, and Offline Digital Vault testing.

Features:
- Correct PWA MIME types (application/manifest+json, application/javascript)
- 'Service-Worker-Allowed: /' header for root and subpath service worker scopes
- Serves both:
  1. Master Campaign PWA Portal (Root: http://localhost:8181)
  2. All-Access Paid User Offline Digital Vault (http://localhost:8181/paid_userlocal_package/START_HERE.html)
- Clean console status with direct clickable URLs
"""

import os
import sys
import argparse
from http.server import HTTPServer, SimpleHTTPRequestHandler

ROOT_DIR = "/mnt/AI/ag/Campaign"

class PWAHTTPRequestHandler(SimpleHTTPRequestHandler):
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
    })

    def end_headers(self):
        # Enable CORS for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        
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

    def log_message(self, format, *args):
        # Clean logging: filter out noisy favicon or poll logs unless error
        status = str(args[1]) if len(args) > 1 else ""
        if status.startswith("4") or status.startswith("5"):
            sys.stderr.write(f"[HTTP {status}] {args[0]}\n")

def run(port=8181, directory=ROOT_DIR):
    os.chdir(directory)
    server_address = ('0.0.0.0', port)
    httpd = HTTPServer(server_address, PWAHTTPRequestHandler)
    print("=" * 72)
    print("      HUURS STUDIO - PWA DEPLOYMENT & LOCAL REVIEW SERVER")
    print("=" * 72)
    print(f"Serving directory : {directory}")
    print(f"Listening on      : http://0.0.0.0:{port}")
    print("-" * 72)
    print("REVIEW LINKS FOR BROWSER:")
    print(f"  ▶ Master Campaign PWA Portal    : http://localhost:{port}/")
    print(f"  ▶ Master PWA App Entrypoint     : http://localhost:{port}/START_HERE.html")
    print(f"  ▶ Paid All-Access Offline Vault : http://localhost:{port}/paid_userlocal_package/START_HERE.html")
    print(f"  ▶ 114 Surahs Master Reader      : http://localhost:{port}/12_PRODUCTS/reader.html")
    print(f"  ▶ Sacred Concepts Guide         : http://localhost:{port}/12_PRODUCTS/SACRED_CONCEPTS_EXPLAINED.html")
    print("-" * 72)
    print("PWA FEATURES ACTIVE:")
    print("  ✓ Service Worker (sw.js) with Cache-First offline strategy")
    print("  ✓ Web App Manifest (manifest.json) with maskable icons")
    print("  ✓ Full offline caching for 77 Surahs, mindmaps & compendiums")
    print("=" * 72)
    sys.stdout.flush()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
        httpd.server_close()

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Huurs Studio Local PWA Review Server")
    parser.add_argument("--port", type=int, default=8181, help="Port to bind (default: 8181)")
    parser.add_argument("--dir", type=str, default=ROOT_DIR, help="Directory to serve (default: workspace root)")
    args = parser.parse_args()
    run(port=args.port, directory=args.dir)
