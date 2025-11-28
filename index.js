require('dotenv').config();

const admin = require('firebase-admin');

const { Client, GatewayIntentBits, Collection, ActivityType, EmbedBuilder } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.commands = new Collection();

// Initialize Firebase (optional for this framework)
if (process.env.FIREBASE_ADMIN_CONFIG) {
    try {
        const serviceAccount = JSON.parse(process.env.FIREBASE_ADMIN_CONFIG);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
        client.db = admin.firestore();
        console.log('Firebase initialized successfully.');
    } catch (error) {
        console.error('Failed to initialize Firebase:', error);
    }
} else {
    console.log('FIREBASE_ADMIN_CONFIG not set. Firebase features disabled.');
}

async function deployCommands(client) {
    const { REST } = require('@discordjs/rest');
    const { Routes } = require('discord-api-types/v10');

    const commands = [];
    const commandFiles = require('fs').readdirSync('./cmd').filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
        const command = require(`./cmd/${file}`);
        console.log(`Loading command: ${command.data.name}`);
        client.commands.set(command.data.name, command);
        commands.push(command.data.toJSON());
    }

    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

    try {
        console.log('Started refreshing application (/) commands...');

        // Register commands globally (for learning purposes; in production, consider guild-specific)
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commands },
        );

        console.log('Successfully reloaded application (/) commands.');
    } catch (error) {
        console.error('Error registering commands:', error);
    }
}

client.once('ready', async () => {
    console.log(`Logged in as ${client.user.tag}!`);
    await deployCommands(client);
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) return;

    try {
        await command.execute(interaction, client);
    } catch (error) {
        console.error(error);
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: 'There was an error while executing this command!', flags: 64 });
        } else {
            await interaction.reply({ content: 'There was an error while executing this command!', flags: 64 });
        }
    }
});

// Safe login: only attempt to login if a token is present.
const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
if (!DISCORD_TOKEN) {
    console.log('DISCORD_TOKEN not set. Set DISCORD_TOKEN in your .env to enable the bot.');
} else {
    client.login(DISCORD_TOKEN).catch(err => console.error('Failed to login:', err));
}