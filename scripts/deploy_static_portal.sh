#!/bin/bash
# Huurs Studio - PWA & Static Portal Sync Script
set -e

ROOT_DIR="/mnt/AI/ag/Campaign"
DEPLOY_DIR="$ROOT_DIR/12_PRODUCTS/deploy"
DOCS_DIR="$ROOT_DIR/docs"

echo "Syncing latest PWA packages into $DEPLOY_DIR and $DOCS_DIR..."

mkdir -p "$DEPLOY_DIR" "$DOCS_DIR"

# Copy root entrypoints
cp "$ROOT_DIR/index.html" "$ROOT_DIR/START_HERE.html"
cp "$ROOT_DIR/index.html" "$ROOT_DIR/12_PRODUCTS/index.html"

# Copy PWA core assets to deploy/
cp "$ROOT_DIR/index.html" "$DEPLOY_DIR/portal.html"
cp "$ROOT_DIR/index.html" "$DEPLOY_DIR/START_HERE.html"
cp "$ROOT_DIR/theater.html" "$DEPLOY_DIR/theater.html"
cp "$ROOT_DIR/12_PRODUCTS/reader.html" "$DEPLOY_DIR/index.html"
cp "$ROOT_DIR/15_MARKETING/landing_page.html" "$DEPLOY_DIR/guide.html"
cp "$ROOT_DIR/manifest.json" "$DEPLOY_DIR/manifest.json"
cp "$ROOT_DIR/sw.js" "$DEPLOY_DIR/sw.js"
cp -r "$ROOT_DIR/icons" "$DEPLOY_DIR/"

# Copy to docs/ for GitHub Pages (excluding symlinks to avoid duplicate large data)
cp "$DEPLOY_DIR/portal.html" "$DOCS_DIR/portal.html"
cp "$DEPLOY_DIR/START_HERE.html" "$DOCS_DIR/START_HERE.html"
cp "$DEPLOY_DIR/theater.html" "$DOCS_DIR/theater.html"
cp "$DEPLOY_DIR/index.html" "$DOCS_DIR/index.html"
cp "$DEPLOY_DIR/guide.html" "$DOCS_DIR/guide.html"
cp "$DEPLOY_DIR/manifest.json" "$DOCS_DIR/manifest.json"
cp "$DEPLOY_DIR/sw.js" "$DOCS_DIR/sw.js"
cp -r "$DEPLOY_DIR/icons" "$DOCS_DIR/"
touch "$DOCS_DIR/.nojekyll"

# Symlink multimedia directories for local and static reviews
[ -e "$DEPLOY_DIR/10_VIDEO" ] || ln -s ../../10_VIDEO "$DEPLOY_DIR/10_VIDEO"
[ -e "$DEPLOY_DIR/08_SCRIPTS" ] || ln -s ../../08_SCRIPTS "$DEPLOY_DIR/08_SCRIPTS"
[ -e "$DEPLOY_DIR/11_AUDIO" ] || ln -s ../../11_AUDIO "$DEPLOY_DIR/11_AUDIO"

[ -e "$DOCS_DIR/10_VIDEO" ] || ln -s ../10_VIDEO "$DOCS_DIR/10_VIDEO"
[ -e "$DOCS_DIR/08_SCRIPTS" ] || ln -s ../08_SCRIPTS "$DOCS_DIR/08_SCRIPTS"
[ -e "$DOCS_DIR/11_AUDIO" ] || ln -s ../11_AUDIO "$DOCS_DIR/11_AUDIO"

echo "✅ PWA deployment packages updated and ready for GitHub Pages / Cloudflare Pages / Local Review!"
