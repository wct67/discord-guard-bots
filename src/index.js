require('dotenv').config();

const { Client, Collection, GatewayIntentBits } = require('discord.js');
const { token } = require('./config');
const { loadCommands } = require('./lib/loadCommands');
const { loadEvents } = require('./lib/loadEvents');

if (!token) {
  console.error('DISCORD_TOKEN is missing. Create a .env file before starting the bot.');
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.commands = new Collection();

loadCommands(client);
loadEvents(client);

client.login(token);
