// src/index.js
import cron from "node-cron";
import "dotenv/config";
import { scanSubreddit } from "./jobs/scanJob.js";

console.log("🚀 Hunt Key Scanner iniciado");

cron.schedule(process.env.SCAN_CRON, async () => {
  try {
    console.log("🔍 Escaneando subreddit...");
    await scanSubreddit();
  } catch (err) {
    console.error("Erro:", err.message);
    console.error("URL:", err.config?.url);
  }
});
