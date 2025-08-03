// 📡 GhostWriter AI Backend Server (Node.js + Express + OpenAI v4+)

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const OpenAI = require('openai');

const app = express();
const port = process.env.PORT || 3000;

// Middleware setup
app.use(cors());
app.use(bodyParser.json());

// OpenAI setup (new v4+ format)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// POST route to handle AI message generation
app.post('/api/generate', async (req, res) => {
  const { input, tone } = req.body;

  if (!input || !tone) {
    return res.status(400).json({ error: 'Missing input or tone' });
  }

  try {
    const systemMessage = `You are an assistant that rewrites emotionally difficult messages in a "${tone}" tone.`;
    const userPrompt = `Rewrite the following message in a "${tone}" tone:\n\n"${input}"`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
    });

    const reply = response.choices[0].message.content.trim();
    res.json({ choices: [reply] });
  } catch (error) {
    console.error('OpenAI error:', error);
    res.status(500).json({ error: 'Something went wrong generating the message' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`✅ GhostWriter server is running at http://localhost:${port}`);
});

