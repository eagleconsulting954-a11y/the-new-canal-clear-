import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const isDev = process.env.NODE_ENV !== 'production';

app.use(express.json());

app.post('/api/agents/chat', async (req, res) => {
  const { system, messages } = req.body;
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return res.json({
      content: 'AI agents require ANTHROPIC_API_KEY. Copy .env.example to .env and add your key. All other demo features work without it.'
    });
  }

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 1000, system, messages })
    });
    const data = await r.json();
    const content = data.content?.map(c => c.text || '').join('') || 'Agent unavailable.';
    res.json({ content });
  } catch (e) {
    console.error('Anthropic API error:', e);
    res.json({ content: 'Agent connection error. Check server logs.' });
  }
});

if (!isDev) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`\nVesselShield ${isDev ? 'API' : 'demo'} running on http://localhost:${PORT}`);
  if (isDev) console.log('Frontend dev server: http://localhost:5173');
  if (!process.env.ANTHROPIC_API_KEY) {
    console.log('⚠  ANTHROPIC_API_KEY not set — AI agents will show a setup prompt');
  }
});
