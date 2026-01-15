// src/notifier/discordNotifier.js
import axios from "axios";

export async function notifyDiscord(code, postUrl) {
  const payload = {
    username: "Jonas",
    embeds: [
      {
        title: "🎁 Nova Key Encontrada",
        color: 0x9b59b6,
        fields: [
          { name: "Código", value: `\`${code}\`` },
          {
            name: "Post",
            value: `[Abrir no Reddit](https://reddit.com${postUrl})`
          }
        ],
        timestamp: new Date().toISOString()
      }
    ]
  };

  await axios.post(process.env.DISCORD_WEBHOOK_URL, payload);
}
