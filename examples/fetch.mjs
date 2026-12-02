#!/usr/bin/env node
/**
 * Drop-in Host swap demo (Amap path preserved).
 * Usage: COCOMAP_API_KEY=sk_coco_xxx node examples/fetch.mjs
 */
const key = process.env.COCOMAP_API_KEY;
if (!key) {
  console.error("Set COCOMAP_API_KEY=sk_coco_YOUR_KEY");
  process.exit(1);
}

const url =
  "https://map.culture09.xyz/v3/place/text?keywords=" +
  encodeURIComponent("天河公园") +
  "&city=" +
  encodeURIComponent("广州");

const res = await fetch(url, {
  headers: {
    Authorization: `Bearer ${key}`,
    Accept: "application/json",
  },
});

const body = await res.json();
console.log(JSON.stringify(body, null, 2));
