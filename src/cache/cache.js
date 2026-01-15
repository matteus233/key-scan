// src/cache/cache.js
import NodeCache from "node-cache";

const cache = new NodeCache({
  stdTTL: Number(process.env.CACHE_TTL_SECONDS || 86400),
  checkperiod: 600
});

export function isCached(key) {
  return cache.has(key);
}

export function addToCache(key) {
  cache.set(key, true);
}
