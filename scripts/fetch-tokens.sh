#!/usr/bin/env bash
# Manually fetch pinned shared design tokens from static.weenas.com.
# Pinned version: v1
# Upgrade workflow:
#   1. Update visual-style spec and release a new version in weenas/static.weenas.com.
#   2. Update TOKEN_VERSION below and re-run: bash scripts/fetch-tokens.sh
#   3. Commit the updated src/styles/weenas-tokens.css so npm run build stays offline-reproducible.
set -euo pipefail

TOKEN_VERSION="v1"
TOKEN_URL="https://static.weenas.com/${TOKEN_VERSION}/tokens/weenas-tokens.css"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_FILE="${ROOT_DIR}/src/styles/weenas-tokens.css"

curl -fsSL "${TOKEN_URL}" -o "${TARGET_FILE}"
echo "Fetched ${TOKEN_URL} -> ${TARGET_FILE}"
