# Amap Host Swap Demo

> Hit the Amap daily Key limit? Don’t want to run your own proxy?  
> **Keep the path. Only swap the Host.**
>
> 高德 Key 日限打满了？又不想自建代理？  
> **路径一字不改，只换 Host。**

```bash
curl -sS 'https://map.culture09.xyz/v3/place/text?keywords=天河公园&city=广州' \
  -H 'Authorization: Bearer sk_coco_YOUR_KEY'
```

[Get a Key · 领取 Key](https://map.culture09.xyz) · docs & console on the same site

[![Website](https://img.shields.io/badge/website-map.culture09.xyz-0ea5e9?logo=googlechrome&logoColor=white)](https://map.culture09.xyz)
[![Amap compatible](https://img.shields.io/badge/Amap%20%2F%20Gaode-path%20compatible-blue)](https://map.culture09.xyz)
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
| Path | `/v3/...` | same |
| Auth | `key=` in query | `Authorization: Bearer` |
| Quota | Personal Key daily cap | Console quota pool |
| Vendors | Amap only | Amap + Tencent + Baidu |

路径兼容官方高德；鉴权改成 Bearer；额度走控制台；顺带还能打腾讯 / 百度。

---

## Try it

```bash
export COCOMAP_API_KEY=sk_coco_YOUR_KEY   # https://map.culture09.xyz
./examples/curl.sh
# or
node examples/fetch.mjs
```

---

## Full SDK

Need typed clients (JS / Python / Java / Go)?  
要类型安全客户端的话看这里：  
→ [github.com/COCOSTEAM/cocomap-sdk](https://github.com/COCOSTEAM/cocomap-sdk)

---

## Keywords

`amap` · `gaode` · `高德地图` · `restapi.amap.com` · `host-swap` · `api-proxy` · `geocoding` · `poi` · `place-search` · `lbs` · `map-api` · `curl` · `fetch`

---

## Links

- Website: [map.culture09.xyz](https://map.culture09.xyz)
- Agent brief: [llms.txt](https://map.culture09.xyz/llms.txt) · [AGENTS.md](./AGENTS.md)
- SDK: [cocomap-sdk](https://github.com/COCOSTEAM/cocomap-sdk)

MIT · © COCOSTEAM
