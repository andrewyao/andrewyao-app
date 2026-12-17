#!/usr/bin/env bash
# Runs each project's scripts/deploy-web.sh (from its sibling checkout), adds the
# page's search-engine text (scripts/app-pages.mjs), commits public/<name> as
# "New release for <name>", rebuilds the museum from every project's showcase/
# folder (scripts/sync-museum.mjs), then pushes once.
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
  "cricket lightcricket"
  "draw    lightdraw"
  "explore lightandexplore"
  "life    lightlifesim"
  "seek    lightandseek"
  "waltz   lightwaltz"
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

for name in ${TARGETS[@]+"${TARGETS[@]}"}; do
  repo="$(repo_for "$name")"
  echo "==> [$name] $repo/scripts/deploy-web.sh"
  ANDREWYAO_APP_DIR="$SITE_DIR" "$PARENT/$repo/scripts/deploy-web.sh"
  node "$SITE_DIR/scripts/app-pages.mjs" "$name"

  git -C "$SITE_DIR" add -A -- "public/$name"
  if git -C "$SITE_DIR" diff --cached --quiet -- "public/$name"; then
    echo "==> [$name] no changes"
  else
    git -C "$SITE_DIR" commit -q -m "New release for $name" -- "public/$name"
    echo "==> [$name] committed"
  fi
done

MUSEUM_FILES=(public/index.html public/museum)
if [[ -n "$(git -C "$SITE_DIR" status --porcelain -- "${MUSEUM_FILES[@]}")" ]]; then
  echo "error: uncommitted changes in the museum; commit or discard them first" >&2
  exit 1
fi
node "$SITE_DIR/scripts/sync-museum.mjs"
git -C "$SITE_DIR" add -A -- "${MUSEUM_FILES[@]}"
if git -C "$SITE_DIR" diff --cached --quiet -- "${MUSEUM_FILES[@]}"; then
  echo "==> [museum] no changes"
else
  git -C "$SITE_DIR" commit -q -m "Update museum from projects" -- "${MUSEUM_FILES[@]}"
  echo "==> [museum] committed"
fi

echo "==> Pushing"
git -C "$SITE_DIR" push
