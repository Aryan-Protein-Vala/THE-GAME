#!/bin/zsh
cd "$0:A:h"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! curl -fsS http://127.0.0.1:4173/ | grep 'The Living Realm' >/dev/null; then
  node server.mjs &
  serverpid=$!
  sleep 1
fi
open "http://127.0.0.1:4173/"
if [[ -n "$serverpid" ]]; then
  echo "Keep this window open while playing. Press Control-C to stop."
  trap 'kill "$serverpid" 2>/dev/null' EXIT
  wait "$serverpid"
fi
