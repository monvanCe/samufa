#!/bin/sh
npx --no-install prettier --write src tests >/dev/null 2>&1 || true
exit 0
