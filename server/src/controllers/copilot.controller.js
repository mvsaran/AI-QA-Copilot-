/**
 * controllers/copilot.controller.js
 * Thin controller layer – delegates to service, sends HTTP responses.
 */

'use strict';

const copilotService = require('../services/copilot.service');

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

/**
 * Extracts the common input payload from a request body.
 */
const buildInput = (body) => ({
  featureTitle: body.featureTitle || '',
  requirement: body.requirement || '',
  domain: body.domain || 'generic',
  techStack: body.techStack || '',
});

/**
 * Wraps an async service call and handles errors uniformly.
 */
const handle = (serviceMethod) => async (req, res, next) => {
  try {
    const input = buildInput(req.body);
    const result = await serviceMethod(input);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

// ──────────────────────────────────────────────
// Controllers
// ──────────────────────────────────────────────

exports.fullAnalysis = handle(copilotService.runFullAnalysis);

exports.clarify = handle(copilotService.runClarification);

exports.acceptanceCriteria = handle(copilotService.runAcceptanceCriteria);

exports.testCases = handle(copilotService.runTestCases);

exports.cypress = handle(copilotService.runCypress);

exports.compareRequirements = async (req, res, next) => {
  try {
    const input = {
      featureTitle: req.body.featureTitle || '',
      oldRequirement: req.body.oldRequirement || '',
      newRequirement: req.body.newRequirement || '',
      domain: req.body.domain || 'generic',
      techStack: req.body.techStack || '',
    };
    const result = await copilotService.runCompare(input);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};
