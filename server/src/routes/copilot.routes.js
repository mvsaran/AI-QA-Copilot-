/**
 * routes/copilot.routes.js
 * Route definitions for the AI QA Copilot API.
 */

'use strict';

const express = require('express');
const router = express.Router();

const copilotController = require('../controllers/copilot.controller');
const { validateFullAnalysis, validateCompare } = require('../utils/validators');

// Full end-to-end analysis (primary endpoint)
router.post('/full-analysis', validateFullAnalysis, copilotController.fullAnalysis);

// Granular endpoints
router.post('/clarify', validateFullAnalysis, copilotController.clarify);
router.post('/acceptance-criteria', validateFullAnalysis, copilotController.acceptanceCriteria);
router.post('/test-cases', validateFullAnalysis, copilotController.testCases);
router.post('/cypress', validateFullAnalysis, copilotController.cypress);

// Requirement change impact analysis
router.post('/compare-requirements', validateCompare, copilotController.compareRequirements);

module.exports = router;
