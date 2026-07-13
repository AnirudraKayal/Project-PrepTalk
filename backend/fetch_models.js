require('dotenv').config();
const fs = require('fs');

async function fetchModels() {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
        const data = await response.json();
        const models = data.models ? data.models.map(m => m.name) : data;
        console.log("Available models:", models);
    } catch (e) {
        console.error(e);
    }
}
fetchModels();
