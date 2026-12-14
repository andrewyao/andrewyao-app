#!/usr/bin/env bash
# Runs each project's scripts/deploy-web.sh (from its sibling checkout), commits
# what it wrote into public/<name> as "New release for <name>", then pushes once.
#
#   scripts/deploy-all.sh              # every project below
#   scripts/deploy-all.sh seek xmas    # just these
#
# Stops at the first failure without pushing; commits made so far stay local.

set -euo pipefail

SITE_DIR="$(cd "$(dirname "$0")/.." && pwd)"
PARENT="$(dirname "$SITE_DIR")"

# <name under public/> <sibling checkout>
PROJECTS=(
  "draw    lightdraw"
  "explore lightandexplore"
  "life    lightlifesim"
  "seek    lightandseek"
  "xmas    lightandxmas"
)

repo_for() {
  local entry name repo
  for entry in "${PROJECTS[@]}"; do
    read -r name repo <<<"$entry"
    [[ "$name" == "$1" ]] && { echo "$repo"; return; }
  done
  return 1
}

if (($# == 0)); then
  for entry in "${PROJECTS[@]}"; do set -- "$@" "${entry%% *}"; done
fi

# Validate everything before deploying anything.
TARGETS=()
for name in "$@"; do
  repo="$(repo_for "$name")" || { echo "error: unknown project '$name'" >&2; exit 1; }
  if [[ ! -x "$PARENT/$repo/scripts/deploy-web.sh" ]]; then
    echo "==> [$name] skipping: no $PARENT/$repo/scripts/deploy-web.sh"
    continue
  fi
  # deploy-web.sh replaces public/<name> wholesale, which would eat local edits.
  if [[ -n "$(git -C "$SITE_DIR" status --porcelain -- "public/$name")" ]]; then
    echo "error: uncommitted changes in public/$name; commit or discard them first" >&2
    exit 1
  fi
  TARGETS+=("$name")
done

if ((${#TARGETS[@]} == 0)); then
  echo "==> Nothing to deploy"
  exit 0
fi

for name in "${TARGETS[@]}"; do
  repo="$(repo_for "$name")"
  echo "==> [$name] $repo/scripts/deploy-web.sh"
  ANDREWYAO_APP_DIR="$SITE_DIR" "$PARENT/$repo/scripts/deploy-web.sh"

  git -C "$SITE_DIR" add -A -- "public/$name"
  if git -C "$SITE_DIR" diff --cached --quiet -- "public/$name"; then
    echo "==> [$name] no changes"
  else
    git -C "$SITE_DIR" commit -q -m "New release for $name" -- "public/$name"
    echo "==> [$name] committed"
  fi
done

echo "==> Pushing"
git -C "$SITE_DIR" push
