/**
 * utils/jsonParser.js
 * Robust JSON extraction utilities.
 * Used as fallback when OpenAI wraps its output in markdown or adds prose.
 */

'use strict';

/**
 * Attempts to extract a JSON object or array from a raw text string.
 * Handles markdown code fences (```json ... ```) and plain curly-brace blocks.
 *
 * @param {string} text
 * @returns {object|null}  Parsed JSON or null if extraction fails
 */
const extractJsonFromText = (text) => {
  if (!text || typeof text !== 'string') return null;

  // Strategy 1: strip ```json ... ``` or ``` ... ``` fences
  const fencePatterns = [
    /```json\s*([\s\S]*?)```/i,
    /```\s*([\s\S]*?)```/,
  ];

  for (const pattern of fencePatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      try {
        return JSON.parse(match[1].trim());
      } catch (_) {
        // continue to next strategy
      }
    }
  }

  // Strategy 2: find the largest balanced {} block
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    try {
      return JSON.parse(text.slice(firstBrace, lastBrace + 1));
    } catch (_) {
      // Fall through
    }
  }

  // Strategy 3: find the largest balanced [] block (array response)
  const firstBracket = text.indexOf('[');
  const lastBracket = text.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket > firstBracket) {
    try {
      return JSON.parse(text.slice(firstBracket, lastBracket + 1));
    } catch (_) {
      // Fall through
    }
  }

  return null;
};

module.exports = { extractJsonFromText };
