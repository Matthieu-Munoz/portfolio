#!/usr/bin/env bash
# Portfolio app setup on the VPS, run as the unprivileged `portfolio-deploy` user
# (no sudo). Root-only steps (user creation, /opt/portfolio, cloudflared route)
# are done once: see deploy/README.md. Idempotent.
#   ssh portfolio-vps 'bash -s' < deploy/setup-vps.sh
set -euo pipefail

DIR=/opt/portfolio
REPO=https://github.com/Matthieu-Munoz/portfolio.git

docker info >/dev/null 2>&1 || { echo "No Docker access: is $USER in the docker group?" >&2; exit 1; }
[[ -w "$DIR" ]] || { echo "$DIR must exist and be owned by $USER" >&2; exit 1; }

# 1. Clone repository if not already cloned
[[ -d "$DIR/.git" ]] || git clone "$REPO" "$DIR"

# 2. Production environment template (populate secrets once, never committed)
if [[ ! -f "$DIR/.env.production" ]]; then
  umask 077
  cp "$DIR/.env.production.example" "$DIR/.env.production"
  echo "Created $DIR/.env.production — populate NEXT_PUBLIC_* values before first deploy."
fi

echo "VPS ready for Portfolio. Deploy with ./deploy/deploy.sh from your machine."
