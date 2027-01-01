#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

chezmoi execute-template --file theme.css.tmpl > theme.css.new
mv theme.css.new theme.css

if [[ "${1:-}" == "--deploy" ]]; then
  out="${NOTE_DIR:?NOTE_DIR is not set}/.obsidian/themes/chezgen"
  mkdir -p "$out"
  cp theme.css manifest.json "$out/"
fi
