import { Client, GatewayIntentBits } from "discord.js";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

const TOKEN = process.env.BOT_TOKEN;
const GUILD_ID = process.env.GUILD_ID;

async function getEthPrice() {
  const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd");
  const json = await res.json();
  return json.ethereum.usd;
}

client.once("clientReady", async () => {
  console.log(`Logged in as ${client.user.tag}`);

  const guild = await client.guilds.fetch(GUILD_ID);

  setInterval(async () => {
    try {
      const price = await getEthPrice();
      await guild.members.me.setNickname(`ETH: $${price}`);
      console.log("Updated price:", price);
    } catch (err) {
      console.log("Error updating:", err);
    }
  }, 600_000); // updates every 10 minutes (safe for Discord rate limits)
});

client.login(TOKEN);
