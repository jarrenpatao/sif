const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const { SYSTEM_PROMPT, buildUserPrompt } = require('../prompts/sif');

const router = express.Router();

// Model pinned per spec. Using max_tokens=1024 — JSON for 3 meals fits well under that.
const MODEL = 'claude-sonnet-4-20250514';
const MAX_TOKENS = 1024;

function extractJson(text) {
  // Defensive parser: Claude is instructed to return JSON only, but in case it wraps
  // the array in prose or a markdown fence, find the first [...] block and parse it.
  if (!text) return null;
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch (_) {
    const start = trimmed.indexOf('[');
    const end = trimmed.lastIndexOf(']');
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch (_) {
        return null;
      }
    }
    return null;
  }
}

function validateMeals(parsed) {
  if (!Array.isArray(parsed) || parsed.length !== 3) return false;
  return parsed.every(
    (m) =>
      m &&
      typeof m.name === 'string' &&
      typeof m.description === 'string' &&
      typeof m.effort_minutes === 'number' &&
      Array.isArray(m.steps) &&
      m.steps.every((s) => typeof s === 'string')
  );
}

router.post('/suggest', async (req, res) => {
  const { ingredients, dietary, effort, makeNow } = req.body || {};

  if (!ingredients || typeof ingredients !== 'string' || !ingredients.trim()) {
    return res.status(400).json({ error: 'Ingredients required.' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'Server missing ANTHROPIC_API_KEY.' });
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const message = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: buildUserPrompt({ ingredients, dietary, effort, makeNow }),
        },
      ],
    });

    const textBlock = message.content.find((b) => b.type === 'text');
    const raw = textBlock ? textBlock.text : '';
    const parsed = extractJson(raw);

    if (!validateMeals(parsed)) {
      return res.status(502).json({
        error: 'Sif returned an unexpected response. Try again.',
        raw: process.env.NODE_ENV === 'production' ? undefined : raw,
      });
    }

    return res.json({ meals: parsed });
  } catch (err) {
    const status = err && err.status ? err.status : 500;
    return res.status(status).json({
      error: 'Sif could not answer right now. Try again in a moment.',
    });
  }
});

module.exports = router;
