const { prefix } = require('../config');

module.exports = {
  name: 'help',
  description: 'Lists available commands.',
  async execute(message) {
    const response = [
      'Komutlar:',
      `${prefix}ping - Bot gecikmesini gösterir`,
      `${prefix}help - Komutları listeler`,
    ].join('\n');

    await message.reply(response);
  },
};