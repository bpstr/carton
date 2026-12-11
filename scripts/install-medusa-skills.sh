#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

checkout=$(mktemp -d)
trap 'find "$checkout" -depth -delete' EXIT
git -C "$checkout" init -q
git -C "$checkout" fetch --quiet --depth=1 https://github.com/medusajs/medusa-agent-skills.git 91734f2d0f9e6add65161885e15aefacb2252f0a
git -C "$checkout" checkout --quiet --detach FETCH_HEAD
npx --yes skills@1.10.1 add "$checkout" --agent codex --copy --yes \
  --skill building-with-medusa building-storefronts building-admin-dashboard-customizations storefront-best-practices
