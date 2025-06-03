const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from "public" directory
app.use(express.static('public'));

app.use(cors());
app.use(bodyParser.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/chat', async (req, res) => {
    const userMessage = req.body.message;
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(userMessage);
        const reply = result.response.text();
        res.json({ reply });
    } catch (err) {
        console.error(err);
        res.status(500).json({ reply: 'Error communicating with Gemini API.' });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
