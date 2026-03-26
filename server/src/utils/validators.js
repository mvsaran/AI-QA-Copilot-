/**
 * utils/validators.js
 * Request body validators (Express middleware) and response schema validators.
 */

'use strict';

// ──────────────────────────────────────────────
// Request validators (middleware)
// ──────────────────────────────────────────────

/**
 * Validates the common full-analysis / per-section request body.
 */
const validateFullAnalysis = (req, res, next) => {
  const { requirement } = req.body;

  if (!requirement || typeof requirement !== 'string' || requirement.trim().length < 10) {
    return res.status(400).json({
      success: false,
      error: 'A requirement of at least 10 characters is required.',
    });
  }

  if (requirement.trim().length > 8000) {
    return res.status(400).json({
      success: false,
      error: 'Requirement text must not exceed 8,000 characters.',
    });
  }

  next();
};

/**
 * Validates the compare-requirements request body.
 */
const validateCompare = (req, res, next) => {
  const { oldRequirement, newRequirement } = req.body;

  if (!oldRequirement || typeof oldRequirement !== 'string' || oldRequirement.trim().length < 10) {
    return res.status(400).json({
      success: false,
      error: 'oldRequirement must be at least 10 characters.',
    });
  }

  if (!newRequirement || typeof newRequirement !== 'string' || newRequirement.trim().length < 10) {
    return res.status(400).json({
      success: false,
      error: 'newRequirement must be at least 10 characters.',
    });
  }

  next();
};

// ──────────────────────────────────────────────
// Response validators
// ──────────────────────────────────────────────

/**
 * Validates critical fields in the full-analysis JSON returned by OpenAI.
 * Throws if the structure is unusable.
 *
 * @param {object} result
 */
const validateAnalysisResult = (result) => {
  if (!result || typeof result !== 'object') {
    throw new Error('OpenAI returned a non-object response for full analysis.');
  }

  const required = ['requirement_summary', 'acceptance_criteria', 'test_cases'];
  const missing = required.filter((key) => !(key in result));

  if (missing.length > 0) {
    throw new Error(
      `OpenAI response is missing required fields: ${missing.join(', ')}`
    );
  }

  if (!Array.isArray(result.acceptance_criteria)) {
    throw new Error('acceptance_criteria must be an array.');
  }

  if (!Array.isArray(result.test_cases)) {
    throw new Error('test_cases must be an array.');
  }
};

module.exports = {
  validateFullAnalysis,
  validateCompare,
  validateAnalysisResult,
};
