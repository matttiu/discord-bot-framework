# Discord Bot Framework

A basic Discord bot framework built with discord.js, including Firebase integration and OAuth2 support for learning purposes.

## Features

- Slash command handling
- Firebase Firestore integration (optional)
- OAuth2 user authentication via localhost server
- Global command registration
- Basic commands: `/whoami` and `/help`

## Security Warning

**Important:** Never commit your `.env` file to version control! It contains sensitive information like API keys and tokens. The `.env` file is already included in `.gitignore` to prevent accidental commits. Always use `.env.example` as a template and keep your secrets private.

If you accidentally commit secrets, GitHub may alert you via secret scanning. Rotate any exposed keys immediately.

## Quick Start

1. Clone or download this repository.

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   - Get your Discord bot token from [Discord Developer Portal](https://discord.com/developers/applications).
   - Set up OAuth2 credentials in the same portal under OAuth2 settings.
   - (Optional) Set up Firebase for database features.

4. Run the bot and OAuth server:
   ```bash
   npm run dev
   ```
   Or run them separately:
   ```bash
   npm start  # Runs the bot
   npm run server  # Runs the OAuth server
   ```

## OAuth2 Setup

To enable user authentication:

1. In Discord Developer Portal, go to your application > OAuth2 > General.
2. Add `http://localhost:3000/oauth/callback` as a redirect URI.
3. Copy Client ID and Client Secret to your `.env` file.
4. The server will handle OAuth callbacks at `/oauth/callback`.

You can generate an OAuth2 URL like this:
```
https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Foauth%2Fcallback&response_type=code&scope=identify
```

## Adding Commands

Add new command files in the `cmd/` folder. Each command should export `data` (SlashCommandBuilder) and `execute` function.

Example command (`cmd/ping.js`):
```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong!'),
    async execute(interaction) {
        await interaction.reply('Pong!');
    },
};
```

## Using Firebase

If `FIREBASE_ADMIN_CONFIG` is set in `.env`, the bot will initialize Firestore. Access it via `client.db` in commands.

Example: Store user data
```javascript
// In a command
const userRef = client.db.collection('users').doc(interaction.user.id);
await userRef.set({ name: interaction.user.username });
```

## Framework Examples

### Basic Bot with Custom Commands
- Add slash commands in `cmd/` for interactions like moderation, fun responses, or utilities.

### OAuth-Enabled Bot
- Use the OAuth server to authenticate users and link Discord accounts to external services.
- Store access tokens securely (e.g., in Firebase) for API calls on behalf of users.

### Database-Integrated Bot
- Use Firebase to persist data like user preferences, server settings, or game stats.
- Example: A quote bot that saves quotes to Firestore.

### Web Dashboard Integration
- Extend the Express server to serve a web interface for bot management.
- Use OAuth tokens to allow users to manage their bot interactions via a website.

## Permissions

Ensure your bot has:
- `applications.commands` scope
- `bot` permissions: Send Messages, Use Slash Commands

## Learning Resources

- [Discord.js Guide](https://discordjs.guide/)
- [Discord OAuth2 Documentation](https://discord.com/developers/docs/topics/oauth2)
- [Firebase Documentation](https://firebase.google.com/docs)

This framework is simplified for educational use.