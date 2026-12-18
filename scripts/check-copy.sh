#!/usr/bin/env bash
# Checks site copy for the house style in docs/content.md.
# Usage: scripts/check-copy.sh [folder]   (default: src app content)
# Exit code 1 when a problem is found.

set -u
targets=("$@")
[ ${#targets[@]} -eq 0 ] && targets=(src app content components)

existing=()
for t in "${targets[@]}"; do [ -e "$t" ] && existing+=("$t"); done
[ ${#existing[@]} -eq 0 ] && { echo "Nothing to check."; exit 0; }

include=(--include=*.tsx --include=*.jsx --include=*.ts --include=*.md --include=*.mdx --include=*.json --include=*.html)
fail=0

report() {
  local title="$1"; shift
  local out
  out=$(grep -rnIE "${include[@]}" "$@" "${existing[@]}" 2>/dev/null)
  if [ -n "$out" ]; then
    echo "== $title"
    echo "$out"
    echo
    fail=1
  fi
}

report "Long dash (use a full stop, comma, colon or brackets)" -e $'\u2014|\u2013'
report "Comma before 'and' (no serial comma)" -e ', and '
report "Exclamation mark in copy" -e '[A-Za-z]![[:space:]"<]'
report "AI slop word" -i -e '\b(elevate|unleash|unlock|empower|seamless(ly)?|cutting-edge|state-of-the-art|game-?changer|revolutioni[sz]e|next level|fast-paced world|digital age|look no further|delve|embark|tapestry|realm|testament|synergy|holistic|one-stop shop|world-class|best-in-class|next-generation|we pride ourselves|passionate about)\b'
report "AI sentence pattern" -i -e "not just [^.]{1,40} but|it's not about [^.]{1,40} it's about|more than just|serves as a|stands as a|plays a (vital|key|crucial|pivotal) role|in the heart of|experts agree|studies show|the future looks bright"
report "Placeholder text" -i -e 'lorem ipsum|your company name|placeholder'

if [ $fail -eq 0 ]; then
  echo "Copy check passed."
else
  echo "Copy check found problems. Some may be false positives inside code; review each line."
fi
exit $fail
