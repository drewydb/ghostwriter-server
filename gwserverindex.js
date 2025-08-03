const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Configuration, OpenAIApi } = require('openai');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

app.post('/api/generate', async (req, res) => {
  const { input, tone } = req.body;
  if (!input || !tone) return res.status(400).json({ error: 'Missing input or tone' });

  try {
    const systemMessage = `You are an assistant that rewrites emotionally difficult messages in a "${tone}" tone.`;
    const userPrompt = `Rewrite the following message in a "${tone}" tone:\n\n"${input}"`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemMessage },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.8,
    });

    const reply = response.data.choices[0].message.content.trim();
    res.json({ choices: [reply] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

