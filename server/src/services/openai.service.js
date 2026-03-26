/**
 * services/openai.service.js
 * All OpenAI interactions isolated here.
 * Centralises model config, temperature, token limits, and JSON parsing.
 */

'use strict';

const OpenAI = require('openai');
const { extractJsonFromText } = require('../utils/jsonParser');

// Lazy-initialise client so missing key gives a useful error at call-time
let _client = null;

const getClient = () => {
  if (!_client) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      throw new Error(
        'OPENAI_API_KEY is not configured. Please add it to your .env file.'
      );
    }
    _client = new OpenAI({ apiKey });
  }
  return _client;
};

const DEFAULT_MODEL = process.env.OPENAI_MODEL || 'gpt-4o';
const DEFAULT_TEMPERATURE = parseFloat(process.env.OPENAI_TEMPERATURE) || 0.2;
const DEFAULT_MAX_TOKENS = parseInt(process.env.OPENAI_MAX_TOKENS) || 4096;

/**
 * Sends a chat completion request and returns the raw text response.
 *
 * @param {string} systemPrompt  – Persona / format instructions
 * @param {string} userPrompt    – The actual user-facing request
 * @param {object} [options]     – Override model / temperature / maxTokens
 * @returns {Promise<string>}
 */
const chat = async (systemPrompt, userPrompt, options = {}) => {
  const client = getClient();

  const response = await client.chat.completions.create({
    model: options.model || DEFAULT_MODEL,
    temperature: options.temperature ?? DEFAULT_TEMPERATURE,
    max_tokens: options.maxTokens || DEFAULT_MAX_TOKENS,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
  });

  const content = response.choices?.[0]?.message?.content ?? '';
  return content.trim();
};

/**
 * Sends a chat request and parses the response as JSON.
 * Falls back to regex-based JSON extraction if direct parse fails.
 *
 * @param {string} systemPrompt
 * @param {string} userPrompt
 * @param {object} [options]
 * @returns {Promise<object>}
 */
const chatJson = async (systemPrompt, userPrompt, options = {}) => {
  const raw = await chat(systemPrompt, userPrompt, options);

  // First attempt: direct JSON parse
  try {
    return JSON.parse(raw);
  } catch (_) {
    // Second attempt: extract JSON block from markdown code fences
    const extracted = extractJsonFromText(raw);
    if (extracted) return extracted;

    // Third attempt: last-resort regex for object-shaped strings
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch (_) {
        // Fall through to error
      }
    }

    const preview = raw.slice(0, 300);
    throw new Error(
      `OpenAI returned non-parseable JSON.\n\nRaw preview:\n${preview}`
    );
  }
};

module.exports = { chat, chatJson };
