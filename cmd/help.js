const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Displays a list of available commands.'),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setTitle('Bot Commands Help')
            .setDescription('Here are the available commands for this bot:')
            .addFields(
                { name: '/whoami', value: 'Replies with your Discord username and user ID (ephemeral).', inline: false },
                { name: '/help', value: 'Displays this help message.', inline: false }
            )
            .setColor(0x0099ff)
            .setFooter({ text: 'This is a basic Discord bot framework for learning.' });

        await interaction.reply({
            embeds: [embed],
            flags: 64  // Ephemeral
        });
    },
};