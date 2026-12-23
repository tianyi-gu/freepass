#!/usr/bin/env bash
# Standalone Postgres test. Auth and Storage are schema fixtures, not hosted APIs.
set -euo pipefail
cd "$(dirname "$0")/../.."
root="$(mktemp -d /tmp/freepass-qa.XXXXXXXX)"
trap 'pg_ctl -D "$root/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$root"' EXIT
unset PGSERVICE PGHOSTADDR
initdb -D "$root/data" -A trust -E UTF8 -U postgres >/dev/null
pg_ctl -D "$root/data" -o "-c listen_addresses='' -k $root" -l "$root/postgres.log" start
psql -X -h "$root" -U postgres -d postgres -v ON_ERROR_STOP=1 -f tests/database/bootstrap.sql -f supabase-schema.sql -f tests/database/verify.sql
