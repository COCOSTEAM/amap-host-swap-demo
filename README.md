# Amap Host Swap Demo

> **高德 Key 日限打满？不想自建代理？**  
> 路径一字不改，只换 Host。

```bash
curl -sS 'https://map.culture09.xyz/v3/place/text?keywords=天河公园&city=广州' \
  -H 'Authorization: Bearer sk_coco_YOUR_KEY'
```

🌐 Get Key / Docs → [https://map.culture09.xyz](https://map.culture09.xyz)

[![Website](https://img.shields.io/badge/website-map.culture09.xyz-0ea5e9?logo=googlechrome&logoColor=white)](https://map.culture09.xyz)
[![Amap compatible](https://img.shields.io/badge/Amap-path%20compatible-blue)](https://map.culture09.xyz)
[![SDK](https://img.shields.io/badge/full%20SDK-cocomap--sdk-black?logo=github)](https://github.com/COCOSTEAM/cocomap-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## Before → After

```diff
- GET https://restapi.amap.com/v3/place/text?keywords=...&key=AMAP_KEY
+ GET https://map.culture09.xyz/v3/place/text?keywords=...
+ Authorization: Bearer sk_coco_YOUR_KEY
```

| | Official Amap | CocoMap |
|--|---------------|---------|
| Path | `/v3/...` | **same** |
| Auth | `key=` query | `Authorization: Bearer` |
| Quota | 个人 Key 日限 | 控制台额度池 |
| Multi-vendor | 高德 only | 高德 + 腾讯 + 百度 |

---

## Try it

```bash
export COCOMAP_API_KEY=sk_coco_YOUR_KEY   # from https://map.culture09.xyz
./examples/curl.sh
# or
node examples/fetch.mjs
```

---

## Full SDK

Typed clients (JS / Python / Java / Go)：  
→ [github.com/COCOSTEAM/cocomap-sdk](https://github.com/COCOSTEAM/cocomap-sdk)

---

## Links

- Website: [map.culture09.xyz](https://map.culture09.xyz)
- SDK: [cocomap-sdk](https://github.com/COCOSTEAM/cocomap-sdk)

MIT · © COCOSTEAM
