// Azure OpenAI Proxy Service (Node.js/Express)
// Place this file in your project root and run with: node azure-openai-proxy.js
// Requires: npm install express axios dotenv

require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const endpoint = process.env.OPENAI_ENDPOINT;
const apiKey = process.env.OPENAI_API_KEY;
const deployment = process.env.OPENAI_DEPLOYMENT;
const apiVersion = process.env.OPENAI_API_VERSION;

app.post('/api/azure-openai', async (req, res) => {
  const { prompt, messages, max_tokens = 128 } = req.body;
  if (!prompt && !messages) {
    return res.status(400).json({ error: 'No prompt or messages provided' });
  }
  try {
    const url = `${endpoint}openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
    const headers = {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    };
    const data = {
      messages: messages || [{ role: 'user', content: prompt }],
      max_tokens,
    };
    const response = await axios.post(url, data, { headers });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Azure OpenAI Proxy running on port ${PORT}`);
});
