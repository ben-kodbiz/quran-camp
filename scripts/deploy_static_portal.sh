#!/bin/bash
# Huurs Studio - PWA & Static Portal Sync Script
set -e

ROOT_DIR="/mnt/AI/ag/Campaign"
DEPLOY_DIR="$ROOT_DIR/12_PRODUCTS/deploy"
DOCS_DIR="$ROOT_DIR/docs"

echo "Syncing latest PWA packages into $DEPLOY_DIR and $DOCS_DIR..."

mkdir -p "$DEPLOY_DIR" "$DOCS_DIR"

# Copy PWA core assets to deploy/
cp "$ROOT_DIR/index.html" "$DEPLOY_DIR/portal.html"
cp "$ROOT_DIR/12_PRODUCTS/reader.html" "$DEPLOY_DIR/index.html"
cp "$ROOT_DIR/15_MARKETING/landing_page.html" "$DEPLOY_DIR/guide.html"
cp "$ROOT_DIR/manifest.json" "$DEPLOY_DIR/manifest.json"
cp "$ROOT_DIR/sw.js" "$DEPLOY_DIR/sw.js"
cp -r "$ROOT_DIR/icons" "$DEPLOY_DIR/"

# Copy to docs/ for GitHub Pages
cp -r "$DEPLOY_DIR"/* "$DOCS_DIR/"
touch "$DOCS_DIR/.nojekyll"

echo "✅ PWA deployment packages updated and ready for GitHub Pages / Cloudflare Pages / Local Review!"
