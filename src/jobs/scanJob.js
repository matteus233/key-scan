// src/jobs/scanJob.js
import axios from "axios";
import { scanText } from "../scanner/scanner.js";
import { isCached, addToCache } from "../cache/cache.js";
import { notifyDiscord } from "../notifier/discordNotifier.js";

export async function scanSubreddit() {
  const url = `https://www.reddit.com/r/${process.env.SUBREDDIT}/new.json?limit=25`;

  function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

await sleep(Math.random() * 1000); // até 1s


  const response = await axios.get(url, {
    headers: {
      "User-Agent": "HuntKeyScanner by Mateus"
    }
  });

  const posts = response.data.data.children;

  for (const item of posts) {
    const post = item.data;
    const content = `${post.title}\n${post.selftext || ""}`;

    const keys = scanText(content);

    for (const key of keys) {
      if (isCached(key)) continue;

      addToCache(key);
      await notifyDiscord(key, post.permalink);
    }
  }
}
