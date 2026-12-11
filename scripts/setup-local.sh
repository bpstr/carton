#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ "$(node -p 'process.versions.node')" != "$(cat .nvmrc)" ]]; then
  echo "Use Node $(cat .nvmrc) for local setup (nvm use)." >&2
  exit 1
fi

for app in backend storefront; do
  if [[ ! -f "$app/.env" ]]; then
    cp "$app/.env.example" "$app/.env"
  fi
done

database=$(cd backend && node --env-file=.env -p 'process.env.DATABASE_URL')
if [[ "$database" != postgresql://carton:carton@127.0.0.1:54329/carton ]]; then
  echo "Local setup seeds only the disposable Compose database in backend/.env.example." >&2
  exit 1
fi

docker compose up -d --wait
npm --prefix backend ci
npm --prefix storefront ci

(
  cd backend
  npm run db:migrate
  npm run seed
)
key=$(cd backend && npm run --silent store:key | sed -n -e 's/^MEDUSA_PUBLISHABLE_KEY=//p')
if [[ "$key" != pk_* ]]; then
  echo "Could not read the seed's publishable key." >&2
  exit 1
fi
# Fill an empty key while preserving settings for a previously configured store.
CARTON_SEEDED_KEY="$key" node --input-type=module <<'JS'
import { readFileSync, writeFileSync } from "node:fs";
import { parseEnv } from "node:util";
const file = "storefront/.env";
const current = readFileSync(file, "utf8");
const keyLine = `MEDUSA_PUBLISHABLE_KEY=${process.env.CARTON_SEEDED_KEY}`;
if (!parseEnv(current).MEDUSA_PUBLISHABLE_KEY) {
  const declaration = /^(?:export[ \t]+)?MEDUSA_PUBLISHABLE_KEY[ \t]*=[^\r\n]*/m;
  const next = declaration.test(current) ? current.replace(declaration, keyLine) : `${current.trimEnd()}\n${keyLine}\n`;
  writeFileSync(file, next);
}
JS

echo "Run npm --prefix backend run dev and npm --prefix storefront run dev in separate terminals."
