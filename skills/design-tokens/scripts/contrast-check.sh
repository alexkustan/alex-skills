#!/bin/bash
# contrast-check.sh — WCAG 2.2 contrast ratio for foreground/background pairs.
#
# Usage: contrast-check.sh FG BG [FG BG ...]
#   Colors are hex: #RGB or #RRGGBB (the leading # is optional).
#
# Writes a human-readable table to stderr and one JSON array to stdout:
#   [{"fg":"#111111","bg":"#ffffff","ratio":18.88,"aa_text":true,"aa_large":true,"aa_ui":true,"aaa_text":true}]
# Exit status: 0 when every pair passes AA for normal text (4.5:1), 1 when any
# pair fails, 2 for bad input.

set -e

TMP=$(mktemp)
trap 'rm -f "$TMP"' EXIT

if [ "$#" -lt 2 ] || [ $(( $# % 2 )) -ne 0 ]; then
  echo "Usage: $0 FG BG [FG BG ...]  (colors as #RGB or #RRGGBB)" >&2
  exit 2
fi

normalize() {
  local c="${1#\#}"
  if [[ "$c" =~ ^[0-9a-fA-F]{3}$ ]]; then
    c="${c:0:1}${c:0:1}${c:1:1}${c:1:1}${c:2:1}${c:2:1}"
  fi
  if ! [[ "$c" =~ ^[0-9a-fA-F]{6}$ ]]; then
    echo "Invalid color: $1 (expected #RGB or #RRGGBB)" >&2
    exit 2
  fi
  echo "#$(echo "$c" | tr 'A-F' 'a-f')"
}

FAILED=0
while [ "$#" -gt 0 ]; do
  FG=$(normalize "$1")
  BG=$(normalize "$2")
  shift 2
  awk -v fg="$FG" -v bg="$BG" '
    function hex(s,    i, c, v, n) {
      n = 0
      for (i = 1; i <= length(s); i++) {
        c = index("0123456789abcdef", substr(s, i, 1)) - 1
        n = n * 16 + c
      }
      return n
    }
    function lin(v) {
      v = v / 255
      return (v <= 0.03928) ? v / 12.92 : ((v + 0.055) / 1.055) ^ 2.4
    }
    function lum(h,    r, g, b) {
      r = hex(substr(h, 2, 2)); g = hex(substr(h, 4, 2)); b = hex(substr(h, 6, 2))
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
    }
    BEGIN {
      l1 = lum(fg); l2 = lum(bg)
      hi = (l1 > l2) ? l1 : l2
      lo = (l1 > l2) ? l2 : l1
      ratio = (hi + 0.05) / (lo + 0.05)
      printf "%s %s %.2f %d %d %d %d\n", fg, bg, ratio, (ratio >= 4.5), (ratio >= 3), (ratio >= 3), (ratio >= 7)
    }' >> "$TMP"
done

printf '%-9s %-9s %-7s %-8s %-9s %-7s %s\n' FG BG RATIO "AA-text" "AA-large" "AA-UI" "AAA-text" >&2
while read -r fg bg ratio aa_t aa_l aa_u aaa_t; do
  yn() { [ "$1" = "1" ] && echo pass || echo FAIL; }
  printf '%-9s %-9s %-7s %-8s %-9s %-7s %s\n' "$fg" "$bg" "$ratio" "$(yn "$aa_t")" "$(yn "$aa_l")" "$(yn "$aa_u")" "$(yn "$aaa_t")" >&2
  [ "$aa_t" = "1" ] || FAILED=1
done < "$TMP"

printf '['
first=1
while read -r fg bg ratio aa_t aa_l aa_u aaa_t; do
  [ "$first" = "1" ] || printf ','
  first=0
  b() { [ "$1" = "1" ] && echo true || echo false; }
  printf '{"fg":"%s","bg":"%s","ratio":%s,"aa_text":%s,"aa_large":%s,"aa_ui":%s,"aaa_text":%s}' \
    "$fg" "$bg" "$ratio" "$(b "$aa_t")" "$(b "$aa_l")" "$(b "$aa_u")" "$(b "$aaa_t")"
done < "$TMP"
printf ']\n'

exit "$FAILED"
