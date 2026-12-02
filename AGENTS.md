# AGENTS.md — Amap Host Swap

For agents replacing `restapi.amap.com` with CocoMap.

## Rule

Keep the Amap path. Change Host + auth only.

```diff
- https://restapi.amap.com/v3/place/text?...&key=AMAP_KEY
+ https://map.culture09.xyz/v3/place/text?...
+ Authorization: Bearer sk_coco_YOUR_KEY
```

## Sources of truth

- https://map.culture09.xyz/llms.txt
- https://map.culture09.xyz/api/openapi.json?provider=amap
- Full SDK: https://github.com/COCOSTEAM/cocomap-sdk

## Examples in this repo

- `examples/curl.sh`
- `examples/fetch.mjs`

Never embed real keys. Get keys at https://map.culture09.xyz.
