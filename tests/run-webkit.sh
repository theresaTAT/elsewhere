#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
runner="$(mktemp -d)/ew-qa"
mkdir -p docs/screenshots docs/results
clang -w -fobjc-arc -framework Cocoa -framework WebKit tests/webkit-runner.m -o "$runner"
for spec in '390 844 mobile' '1280 940 desktop'; do
  set -- $spec
  "$runner" "$PWD/dist/Elsewhere.html" "$1" "$2" "$PWD/docs/screenshots/$3.png" "$PWD/tests/flows.browser.js" "file:///tmp/ew-qa-$3-$$-main/index.html" >"docs/results/$3.txt"
  cat "docs/results/$3.txt"
  "$runner" "$PWD/dist/Elsewhere.html" "$1" "$2" "$PWD/docs/screenshots/$3.png" "$PWD/tests/extra.browser.js" "file:///tmp/ew-qa-$3-$$-extra/index.html" >"docs/results/$3-extra.txt"
  cat "docs/results/$3-extra.txt"
  "$runner" "$PWD/dist/Elsewhere.html" "$1" "$2" "$PWD/docs/screenshots/$3.png" "$PWD/tests/design.browser.js" "file:///tmp/ew-qa-$3-$$-design/index.html" >"docs/results/$3-design.txt"
  cat "docs/results/$3-design.txt"
done
for spec in '320 700 compact' '768 1024 tablet'; do
  set -- $spec
  "$runner" "$PWD/dist/Elsewhere.html" "$1" "$2" "/tmp/ew-qa-$$-$3.png" "$PWD/tests/design.browser.js" "file:///tmp/ew-qa-$3-$$-design/index.html" >"docs/results/$3-design.txt"
  cat "docs/results/$3-design.txt"
done

for spec in '320 700 compact' '390 844 mobile' '1280 940 desktop'; do
  set -- $spec
  "$runner" "$PWD/dist/Elsewhere.html" "$1" "$2" "/tmp/ew-qa-$$-$3-soft.png" "$PWD/tests/soft.browser.js" "file:///tmp/ew-qa-$3-$$-soft/index.html" >"docs/results/$3-soft.txt"
  cat "docs/results/$3-soft.txt"
done
