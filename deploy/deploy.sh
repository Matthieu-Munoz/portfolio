#!/usr/bin/env bash
# Deploy the current origin/main to the VPS: tag the healthy running image :previous,
# build the new image while the old container keeps serving, swap, and verify health.
# Undo: deploy/README.md, Rollback.
#   PORTFOLIO_SSH=portfolio-vps ./deploy/deploy.sh
set -euo pipefail

HOST="${PORTFOLIO_SSH:-portfolio-vps}"
DIR="${PORTFOLIO_DIR:-/opt/portfolio}"
VERSION="$(git rev-parse --short HEAD)"

if [[ -n "$(git status --porcelain --untracked-files=no)" ]]; then
  echo "Tracked working tree has uncommitted changes; commit first." >&2
  exit 1
fi
if [[ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main 2>/dev/null)" ]]; then
  echo "HEAD is not origin/main; push first (the VPS pulls from GitHub)." >&2
  exit 1
fi

echo "Deploying $VERSION to $HOST:$DIR"
ssh "$HOST" bash -s -- "$DIR" "$VERSION" <<'REMOTE'
set -euo pipefail
cd "$1"
export APP_VERSION="$2"
compose() { docker compose -f compose.prod.yml --env-file .env.production "$@"; }

git fetch --quiet origin main
git checkout --quiet --detach "$2"

# 1. Tag currently running healthy web image as :previous for instant rollback.
container="$(compose ps -a -q web </dev/null || true)"
if [[ -n "$container" ]]; then
  state="$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$container" </dev/null)"
  if [[ "$state" == "healthy" ]]; then
    image="$(docker inspect --format '{{.Image}}' "$container" </dev/null)"
    docker tag "$image" portfolio-web:previous </dev/null
    echo "Tagged healthy image as portfolio-web:previous"
  else
    echo "Current web container is $state (not healthy); keeping existing portfolio-web:previous."
  fi
fi

# 2. Build new image while existing container continues serving.
compose build web </dev/null

# 3. Swap container.
compose up -d --no-build --remove-orphans web </dev/null

# 4. Wait for Docker healthcheck (/api/health).
new_container="$(compose ps -q web </dev/null)"
for _ in {1..30}; do
  state="$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$new_container" </dev/null)"
  if [[ "$state" == "healthy" ]]; then
    echo "Deploy $APP_VERSION succeeded (container healthy)."
    docker image prune -f </dev/null >/dev/null 2>&1 || true
    exit 0
  fi
  sleep 2
done

echo "Container failed to become healthy within 60s (state: $state)." >&2
compose logs --tail=50 web </dev/null >&2
exit 1
REMOTE
