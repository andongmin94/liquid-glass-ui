#!/usr/bin/env bash
# Run from the repository root. The workflow selects the stage and browser profile.
set -euo pipefail

case "$1" in
  registry)
    cd registry
    npm run lint
    npm run typecheck
    npm run build
    ;;
  docs)
    cd docs
    npm run lint
    npm run typecheck
    npm run build:site
    npm run check:budget
    ;;
  core)
    npm run test:browser --prefix docs
    ;;
  consumers)
    mkdir -p docs/test-results/installed-consumers
    npm run consumer:verify --prefix registry 2>&1 | tee docs/test-results/installed-consumers/verify.log
    ;;
  generated)
    diff -qr registry/public/r docs/dist/public/r
    ;;
  browser)
    cd docs
    mkdir -p test-results/review
    node --test --test-name-pattern="catalog layout" tests/distribution.test.mjs 2>&1 | tee test-results/review/catalog.log
    if [[ "$PLAYWRIGHT_BROWSER" != chromium ]]; then
      node --test tests/consumer.test.mjs 2>&1 | tee test-results/review/interactions.log
    fi
    ;;
  independent)
    mkdir -p docs/test-results/independent-items
    npm run consumer:verify --prefix registry -- --shard="$2" 2>&1 | tee docs/test-results/independent-items/verify.log
    ;;
  *)
    echo "Unknown verification stage: $1" >&2
    exit 1
    ;;
esac
