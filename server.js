require('dotenv').config();
const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');

const app = express();
const PORT = process.env.OAUTH_PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// OAuth callback route
app.get('/oauth/callback', async (req, res) => {
    const { code, state } = req.query;

    if (!code) {
        return res.status(400).send('No code provided');
    }

    try {
        // Exchange code for access token
        const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                client_id: process.env.DISCORD_CLIENT_ID,
                client_secret: process.env.DISCORD_CLIENT_SECRET,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: process.env.REDIRECT_URI,
            }),
        });

        const tokenData = await tokenResponse.json();

        if (tokenData.error) {
            console.error('OAuth error:', tokenData);
            return res.status(400).send('OAuth error: ' + tokenData.error_description);
        }

        // Here you can store the token or handle user authentication
        console.log('OAuth successful:', tokenData);

        // Redirect to a success page or back to the bot
        res.send('OAuth successful! You can close this window.');
    } catch (error) {
        console.error('Error during OAuth:', error);
        res.status(500).send('Internal server error');
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`OAuth server listening on http://localhost:${PORT}`);
});

module.exports = app;