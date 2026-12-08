<div align="center">

# Stark Website Cloner

### Turn public websites into portable Discord-ready archives

[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Discord.js](https://img.shields.io/badge/Discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.js.org)
[![License](https://img.shields.io/badge/License-Custom-red?style=for-the-badge)](./LICENSE)

A modern Discord bot that captures public website front-ends and packages their HTML, CSS, JavaScript, images, fonts, and linked assets into a ZIP archive.

**Bot:** `Stark Website Cloner` · **Command:** `/clone` · **Status:** `Streaming`

</div>

---

## ✨ Features

- 🚀 Slash-command based website cloning
- 📦 Automatic ZIP archive generation
- 🔗 Local asset path rewriting
- 🖼️ HTML, CSS, JavaScript, image, and font support
- ⚡ Concurrent asset downloading
- 🛡️ Public HTTP(S) URL validation
- 📊 Live Discord progress updates
- ❤️ Built-in health endpoints
- 🔐 Environment-based credential management

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| Node.js 20+ | Runtime |
| Discord.js v14 | Discord interactions and bot presence |
| Express 5 | Health server |
| Archiver | ZIP archive generation |
| Pino | Structured logging |

## 📋 Requirements

- Node.js 20 or newer
- npm
- A Discord application and bot
- The bot invited to a server
- Permission to install and use application commands

## ⚙️ Installation

```bash
npm install
```

Create a Discord application at the [Discord Developer Portal](https://discord.com/developers/applications), enable the bot, and copy the following values:

- Application Client ID
- Bot Token

Open `src/config.js` and add your credentials:

```js
const config = {
  discordToken: "YOUR_DISCORD_BOT_TOKEN",
  discordClientId: "YOUR_DISCORD_APPLICATION_CLIENT_ID",
  port: 5000,
};
```

> [!WARNING]
> Never share or upload `src/config.js` to public GitHub repositories because it contains your private Discord bot token. Keep the file local or remove the token before publishing source code.

## ▶️ Running the Bot

### Production-style start

```bash
npm start
```

### Development mode

```bash
npm run dev
```

The health server runs on `http://localhost:5000` by default:

- `GET /` — service summary
- `GET /api/healthz` — health status

## 💬 Commands

| Command | Description |
|---|---|
| `/clone url:https://example.com` | Download and package a public website front-end |
| `/help` | Show usage, limits, and excluded content |
| `/about` | Show project information |

## 📦 Included

- HTML files
- CSS stylesheets
- JavaScript files
- Images and fonts
- Rewritten references to downloaded local assets
- A generated `README.md` inside the archive

## 🚫 Limitations

Stark Website Cloner only snapshots public front-end content.

It does not copy:

- Login-protected or private pages
- Server-side source code
- Databases
- Payment or account systems
- Paywalled content
- Dynamic server-generated features

Additional limits include:

- Public HTTP/HTTPS websites only
- Maximum of 80 discovered assets
- 10 MB total downloaded content
- 10 MB ZIP upload limit
- 3 MB page size limit
- 2 MB per asset limit

## 🔒 Security

Never share or upload `src/config.js` with a real Discord bot token.

Before publishing this repository publicly, replace the token and client ID in `src/config.js` with placeholders or keep the entire configuration file private.

## ☁️ Hosting

The bot can be hosted on a VPS, private server, or any Node.js-compatible platform. Update the `port` value in `src/config.js` when a custom health-server port is required.

## 📄 License

Custom license — see [LICENSE](./LICENSE).

## 👤 Author

**Stark Coder ! (@notrivu.exe)**  
Stark Development

- GitHub: https://github.com/itscryzix
- Community: https://discord.gg/jZTKtpVsZU
