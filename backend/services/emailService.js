const { google } = require('googleapis');
require('dotenv').config();

const oAuth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);

oAuth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });

const sendWelcomeEmail = async (userEmail) => {
    try {
        const gmail = google.gmail({ version: 'v1', auth: oAuth2Client });
        
        const subject = 'Welcome to GenAI JobPrep! 🎉';
        const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString('base64')}?=`;
        
        const messageParts = [
            `From: GenAI JobPrep <${process.env.EMAIL_USER}>`,
            `To: ${userEmail}`,
            'Content-Type: text/html; charset=utf-8',
            'MIME-Version: 1.0',
            `Subject: ${utf8Subject}`,
            '',
            `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #d4af37;">Welcome to GenAI JobPrep! 🎉</h2>
                <p>Hello,</p>
                <p>Welcome to GenAI JobPrep! We're excited to help you land your dream job with AI-powered resume analysis and tailored mock interviews.</p>
                <br/>
                <p>Best regards,</p>
                <p><strong>The GenAI JobPrep Team</strong></p>
            </div>
            `
        ];
        
        const message = messageParts.join('\n');
        
        // Base64URL encode the message
        const encodedMessage = Buffer.from(message)
            .toString('base64')
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');

        const result = await gmail.users.messages.send({
            userId: 'me',
            requestBody: {
                raw: encodedMessage,
            },
        });
        
        console.log('Welcome email sent via Gmail API to:', userEmail);
        return result;
    } catch (error) {
        console.error('Failed to send welcome email:', error);
        return null; 
    }
};

module.exports = {
    sendWelcomeEmail,
};
