const { prefix } = require('../config');

module.exports = {
  name: 'messageCreate',
  execute(message, client) {
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix)) return;

    const [commandName] = message.content.slice(prefix.length).trim().split(/\s+/);
    const command = client.commands.get(commandName.toLowerCase());

    if (!command) return;

    command.execute(message).catch(async (error) => {
      console.error(error);
      await message.reply('Komut çalıştırılamadı.');
    });
  },
};