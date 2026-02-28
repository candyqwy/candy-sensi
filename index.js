const { Client, GatewayIntentBits } = require('discord.js');

const token = process.env.TOKEN;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log('Bot ligado! 🎉');
});

client.login(token);
