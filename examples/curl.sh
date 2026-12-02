#!/usr/bin/env bash
# Amap-compatible path; only Host + Bearer change.
set -euo pipefail

: "${COCOMAP_API_KEY:?set COCOMAP_API_KEY=sk_coco_YOUR_KEY}"

curl -sS "https://map.culture09.xyz/v3/place/text?keywords=%E5%A4%A9%E6%B2%B3%E5%85%AC%E5%9B%AD&city=%E5%B9%BF%E5%B7%9E" \
  -H "Authorization: Bearer ${COCOMAP_API_KEY}" \
  -H "Accept: application/json" | python3 -m json.tool
