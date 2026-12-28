#!/usr/bin/env bash
set -euo pipefail

# The setup action already provides Sergeant. Build WASM before assembling the library.
MISE_DISABLE_TOOLS=http:sgt bun run wasm:prepare
sgt --no-daemon install --frozen
sgt --no-daemon run library-dist
sgt --no-daemon run docs-content
