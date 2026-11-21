#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="${1:-$HOME/.agents/skills}"

mkdir -p "$TARGET_DIR"

link_into() {
  local dest="$1"
  mkdir -p "$dest"
  for bucket in product productivity; do
    if [ -d "$REPO_ROOT/skills/$bucket" ]; then
      for skill_dir in "$REPO_ROOT/skills/$bucket"/*; do
        [ -d "$skill_dir" ] || continue
        local skill_name
        skill_name="$(basename "$skill_dir")"
        ln -sfn "$skill_dir" "$dest/$skill_name"
        echo "Linked $skill_name -> $dest/$skill_name"
      done
    fi
  done
}

link_into "$TARGET_DIR"

if [ -z "${1:-}" ] && [ -d "$HOME/.claude" ]; then
  link_into "$HOME/.claude/skills"
fi
