#!/usr/bin/env bash
# Idempotent userspace installer for EffectCraft CLI (no sudo, pure CPU compatible)
set -euo pipefail

VER="${EFFECTCRAFT_VERSION:-0.24.1}"
ARCH="$(uname -m)"
case "$ARCH" in
  x86_64)  ASSET="effectcraft-${VER}-linux-x86_64.tar.gz" ;;
  aarch64) ASSET="effectcraft-${VER}-linux-aarch64.tar.gz" ;;
  *) echo "Unsupported arch: $ARCH" >&2; exit 1 ;;
esac

DEST="${HOME}/.local/opt/effectcraft"
BIN_DIR="${HOME}/.local/bin"
mkdir -p "$DEST" "$BIN_DIR"

if [[ -x "${BIN_DIR}/effectcraft-cli" ]] && "${BIN_DIR}/effectcraft-cli" --version | grep -q "$VER"; then
  echo "effectcraft-cli ${VER} already installed at ${BIN_DIR}/effectcraft-cli"
  exit 0
fi

URL="https://github.com/storytold/effectcraft/releases/download/v${VER}/${ASSET}"
TMP="/tmp/${ASSET}"
echo "Downloading ${URL}..."
curl -fSL "$URL" -o "$TMP"
tar --no-same-owner -xzf "$TMP" -C "$DEST" --strip-components=1
rm -f "$TMP"

ln -sf "${DEST}/bin/effectcraft" "${BIN_DIR}/effectcraft"
ln -sf "${DEST}/bin/effectcraft-cli" "${BIN_DIR}/effectcraft-cli"

"${BIN_DIR}/effectcraft-cli" --version
echo "Installed cleanly. Ensure ~/.local/bin is in PATH."
