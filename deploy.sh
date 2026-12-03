#!/usr/bin/env bash
set -euo pipefail
repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$repo_dir"
git rev-parse --is-inside-work-tree >/dev/null
if ! git diff --quiet || ! git diff --cached --quiet; then
    echo 'Tracked files have local changes. Commit or save them before deployment.' >&2
    exit 1
fi
git pull --ff-only
docker compose config --quiet
previous_image="$(docker compose images -q menu 2>/dev/null | head -n 1)"
rollback_tag="personages-menu-rollback:$(date -u +%Y%m%d%H%M%S)"
if [ -n "$previous_image" ]; then docker image tag "$previous_image" "$rollback_tag"; fi
docker compose build menu
docker compose run --rm --no-deps menu -t
if ! docker compose up -d --no-deps menu; then
    echo "Starting the site failed. Previous image, if present: $rollback_tag" >&2
    exit 1
fi
for attempt in 1 2 3 4 5; do
    if curl --fail --silent --show-error --max-time 3 http://127.0.0.1:8088/healthz; then
        printf '\nSite deployed. Commit: '
        git rev-parse --short HEAD
        exit 0
    fi
    sleep 1
done
echo "Health check failed. Run docker compose logs --tail=50 menu. Previous image: $rollback_tag" >&2
exit 1
