const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('whoami')
        .setDescription('Returns your Discord username and user ID (ephemeral, visible only to you).'),

    async execute(interaction) {
        await interaction.reply({
            content: `Your username: ${interaction.user.username}\nYour user ID: ${interaction.user.id}`,
            flags: 64  // Ephemeral
        });
    },
};