const nodemailer = require('nodemailer');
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
        const accessToken = await oAuth2Client.getAccessToken();

        const transport = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                type: 'OAuth2',
                user: process.env.EMAIL_USER,
                clientId: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
                accessToken: accessToken.token,
            },
        });

        const mailOptions = {
            from: `GenAI JobPrep <${process.env.EMAIL_USER}>`,
            to: userEmail,
            subject: 'Welcome to GenAI JobPrep! 🎉',
            text: `Hello,\n\nWelcome to GenAI JobPrep! We're excited to help you land your dream job with AI-powered resume analysis and tailored mock interviews.\n\nBest regards,\nThe GenAI JobPrep Team`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #d4af37;">Welcome to GenAI JobPrep! 🎉</h2>
                    <p>Hello,</p>
                    <p>Welcome to GenAI JobPrep! We're excited to help you land your dream job with AI-powered resume analysis and tailored mock interviews.</p>
                    <br/>
                    <p>Best regards,</p>
                    <p><strong>The GenAI JobPrep Team</strong></p>
                </div>
            `,
        };

        const result = await transport.sendMail(mailOptions);
        console.log('Welcome email sent to:', userEmail);
        return result;
    } catch (error) {
        console.error('Failed to send welcome email:', error);
        // We don't want an email failure to crash the registration process
        return null; 
    }
};

module.exports = {
    sendWelcomeEmail,
};
