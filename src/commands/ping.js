const { formatLatency } = require('../utils/formatLatency');

module.exports = {
  name: 'ping',
  description: 'Replies with Pong!',
  async execute(message) {
    const sent = await message.reply('Pong!');
    const latency = sent.createdTimestamp - message.createdTimestamp;
    await sent.edit(`Pong! Bot gecikmesi: ${formatLatency(latency)}`);
  },
};
