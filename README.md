# Amap Host Swap Demo · 高德 Host 一键替换

> **EN** Amap Key daily limit hit? Don’t want to self-host a proxy?  
> Keep the path. Only swap the Host.  
>
> **中文** 高德 Key 日限打满？不想自建代理？  
> 路径一字不改，只换 Host。

```bash
# Amap-compatible path · 高德兼容路径
curl -sS 'https://map.culture09.xyz/v3/place/text?keywords=天河公园&city=广州' \
  -H 'Authorization: Bearer sk_coco_YOUR_KEY'
```

🌐 **Get Key / Docs · 领取 Key / 文档** → [https://map.culture09.xyz](https://map.culture09.xyz)

[![Website](https://img.shields.io/badge/website-map.culture09.xyz-0ea5e9?logo=googlechrome&logoColor=white)](https://map.culture09.xyz)
[![Amap compatible](https://img.shields.io/badge/Amap%20%2F%20Gaode-path%20compatible-blue)](https://map.culture09.xyz)
[![SDK](https://img.shields.io/badge/full%20SDK-cocomap--sdk-black?logo=github)](https://github.com/COCOSTEAM/cocomap-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Keywords · 关键词：** `amap` · `gaode` · `高德地图` · `restapi.amap.com` · `host-swap` · `api-proxy` · `geocoding` · `poi` · `place-search` · `lbs` · `map-api` · `curl` · `fetch` · `drop-in-replacement`

---

## Before → After · 替换前后

```diff
- GET https://restapi.amap.com/v3/place/text?keywords=...&key=AMAP_KEY
+ GET https://map.culture09.xyz/v3/place/text?keywords=...
+ Authorization: Bearer sk_coco_YOUR_KEY
```

| | Official Amap · 官方高德 | CocoMap |
|--|---------------|---------|
| Path · 路径 | `/v3/...` | **same · 不变** |
| Auth · 鉴权 | `key=` query | `Authorization: Bearer` |
| Quota · 配额 | Personal Key daily cap · 个人 Key 日限 | Console quota pool · 控制台额度池 |
| Vendors · 厂商 | Amap only · 仅高德 | Amap + Tencent + Baidu · 高德 + 腾讯 + 百度 |

---

## Try it · 试跑

```bash
export COCOMAP_API_KEY=sk_coco_YOUR_KEY   # from https://map.culture09.xyz
./examples/curl.sh
# or
node examples/fetch.mjs
```

---

## Full SDK · 完整 SDK

Typed clients (JS / Python / Java / Go) · 类型安全客户端：  
→ [github.com/COCOSTEAM/cocomap-sdk](https://github.com/COCOSTEAM/cocomap-sdk)

---

## Links · 链接

- Website · 官网: [map.culture09.xyz](https://map.culture09.xyz)
- SDK: [cocomap-sdk](https://github.com/COCOSTEAM/cocomap-sdk)

MIT · © COCOSTEAM
