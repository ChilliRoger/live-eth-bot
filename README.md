# Live Ethereum Price Discord Bot

A simple Discord bot that displays the live Ethereum (ETH) price in its nickname, updating every 10 minutes.

## Features

- 🔄 Updates ETH price every 10 minutes
- 💰 Displays live market rate in bot's nickname
- 🆓 Completely free using CoinGecko API
- ⚡ Lightweight and easy to deploy

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- A Discord account
- A Discord server where you have admin permissions

## Setup

### 1. Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to the "Bot" tab and click "Add Bot"
4. Under "Privileged Gateway Intents", enable:
   - `SERVER MEMBERS INTENT`
5. Copy your bot token (you'll need this later)

### 2. Invite Bot to Your Server

1. Go to the "OAuth2" → "URL Generator" tab
2. Select scopes: `bot`
3. Select bot permissions: `Change Nickname`
4. Copy the generated URL and open it in your browser
5. Select your server and authorize the bot

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
BOT_TOKEN=your_discord_bot_token_here
GUILD_ID=your_discord_server_id_here
```

**How to get your Server ID:**
1. Enable Developer Mode in Discord (Settings → Advanced → Developer Mode)
2. Right-click your server icon → Copy Server ID

### 5. Run the Bot

```bash
node index.js
```

You should see: `Logged in as YourBotName#0000`

The bot will now update its nickname with the live ETH price every 10 minutes!

## How It Works

- Fetches live Ethereum price from [CoinGecko API](https://www.coingecko.com/en/api)
- Updates the bot's nickname in your Discord server
- Nickname format: `ETH: $3,245` (example)
- Updates every 10 minutes to respect Discord's rate limits

## Rate Limits

- **Discord**: 1 nickname change per 10 minutes (we're well within limits)
- **CoinGecko**: 50 calls/minute on free tier (we use 1 every 10 minutes)

## Free 24/7 Hosting Options

To keep your bot running without keeping your PC on:

- [Railway](https://railway.app/) - 500 free hours/month
- [Render](https://render.com/) - Free tier available
- [Replit](https://replit.com/) - Free tier with always-on option

## Troubleshooting

**Bot doesn't change nickname:**
- Make sure the bot has "Change Nickname" permission
- Ensure your bot role is lower than your own role in the server hierarchy

**Import errors:**
- Verify `"type": "module"` is in your `package.json`

**Bot goes offline:**
- Keep the terminal/command prompt running
- Consider using a free hosting service for 24/7 uptime

## License

ISC

## Contributing

Feel free to open issues or submit pull requests!
