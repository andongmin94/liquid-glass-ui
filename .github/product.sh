#!/usr/bin/env bash
# Additional regression suites for liquid-glass-ui. Called from docs/.
set -euo pipefail

case "$1" in
  core)
    npm run test:browser
    ;;
  browser)
    mkdir -p test-results/review
    node --test --test-name-pattern="catalog layout" tests/distribution.test.mjs 2>&1 | tee test-results/review/catalog.log
    if [[ "$PLAYWRIGHT_BROWSER" != chromium ]]; then
      node --test tests/consumer.test.mjs 2>&1 | tee test-results/review/interactions.log
    fi
    ;;
esac
