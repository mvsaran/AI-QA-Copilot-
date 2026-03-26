/**
 * services/copilot.service.js
 * Orchestrates prompt building → OpenAI call → response validation.
 * Each exported function corresponds to one analysis type.
 */

'use strict';

const { chatJson } = require('./openai.service');
const {
  QA_ANALYST_SYSTEM,
  CLARIFY_SYSTEM,
  ACCEPTANCE_CRITERIA_SYSTEM,
  TEST_CASES_SYSTEM,
  CYPRESS_SYSTEM,
  COMPARE_SYSTEM,
} = require('../prompts/systemPrompts');
const {
  buildFullAnalysisPrompt,
  buildClarifyPrompt,
  buildAcceptanceCriteriaPrompt,
  buildTestCasesPrompt,
  buildCypressPrompt,
  buildComparePrompt,
} = require('../prompts/promptBuilders');
const { validateAnalysisResult } = require('../utils/validators');

// ──────────────────────────────────────────────
// Full Analysis
// ──────────────────────────────────────────────

const runFullAnalysis = async (input) => {
  const prompt = buildFullAnalysisPrompt(input);
  const result = await chatJson(QA_ANALYST_SYSTEM, prompt);
  validateAnalysisResult(result); // throws on critical schema violations
  return result;
};

// ──────────────────────────────────────────────
// Clarification
// ──────────────────────────────────────────────

const runClarification = async (input) => {
  const prompt = buildClarifyPrompt(input);
  return chatJson(CLARIFY_SYSTEM, prompt);
};

// ──────────────────────────────────────────────
// Acceptance Criteria
// ──────────────────────────────────────────────

const runAcceptanceCriteria = async (input) => {
  const prompt = buildAcceptanceCriteriaPrompt(input);
  return chatJson(ACCEPTANCE_CRITERIA_SYSTEM, prompt);
};

// ──────────────────────────────────────────────
// Test Cases
// ──────────────────────────────────────────────

const runTestCases = async (input) => {
  const prompt = buildTestCasesPrompt(input);
  return chatJson(TEST_CASES_SYSTEM, prompt);
};

// ──────────────────────────────────────────────
// Cypress Skeleton
// ──────────────────────────────────────────────

const runCypress = async (input) => {
  const prompt = buildCypressPrompt(input);
  return chatJson(CYPRESS_SYSTEM, prompt);
};

// ──────────────────────────────────────────────
// Compare Requirements
// ──────────────────────────────────────────────

const runCompare = async (input) => {
  const prompt = buildComparePrompt(input);
  return chatJson(COMPARE_SYSTEM, prompt);
};

module.exports = {
  runFullAnalysis,
  runClarification,
  runAcceptanceCriteria,
  runTestCases,
  runCypress,
  runCompare,
};
