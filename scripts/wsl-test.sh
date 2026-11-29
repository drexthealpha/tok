#!/usr/bin/env bash
# Run the chain tests on Linux (LiteSVM has no Windows build).
set -euo pipefail
SRC=${SRC:-/mnt/c/Users/zulab/tok}
DST=${DST:-$HOME/tok-test}
mkdir -p "$DST"
rsync -a --delete --exclude node_modules --exclude .git --exclude android --exclude 'target/release' --exclude 'target/sbpf*' "$SRC/" "$DST/"
cd "$DST"
command -v pnpm >/dev/null || corepack enable pnpm
pnpm install --frozen-lockfile --prefer-offline >/dev/null
pnpm exec vitest run "${@:-tests}"
