const fs = require('fs');
const path = require('path');

function loadCommands(client) {
  const commandsPath = path.join(__dirname, '..', 'commands');
  const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));

  for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));

    if (!command.name || typeof command.execute !== 'function') {
      console.warn(`Skipping invalid command file: ${file}`);
      continue;
    }

    client.commands.set(command.name, command);
  }
}

module.exports = { loadCommands };