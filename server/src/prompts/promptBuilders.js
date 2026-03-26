/**
 * prompts/promptBuilders.js
 * Builds the user-facing prompt strings sent to OpenAI.
 * Each builder returns a precise, JSON-schema-aware prompt string.
 */

'use strict';

// ──────────────────────────────────────────────
// Helper
// ──────────────────────────────────────────────

const contextBlock = ({ featureTitle, requirement, domain, techStack }) => `
Feature title   : ${featureTitle || 'Not provided'}
Domain          : ${domain || 'Generic SaaS'}
Tech stack hints: ${techStack || 'Not specified'}

Raw requirement / user story:
"""
${requirement}
"""
`.trim();

// ──────────────────────────────────────────────
// Full Analysis Prompt
// ──────────────────────────────────────────────

/**
 * Builds the user prompt for the full end-to-end QA analysis.
 * Returns a JSON-shape instruction plus the input context.
 */
const buildFullAnalysisPrompt = (input) => `
Perform a complete QA analysis on the following software requirement.

${contextBlock(input)}

Return a SINGLE valid JSON object matching EXACTLY this schema 
(all keys required; use empty arrays where data is not applicable):

{
  "feature_title": "string",
  "requirement_summary": "string – concise, clarified restatement of what the feature needs to do",
  "ambiguities": ["string", ...],
  "clarification_questions": ["string", ...],
  "business_rules": ["string", ...],
  "dependencies": ["string", ...],
  "acceptance_criteria": [
    {
      "scenario": "string – short scenario name",
      "given": "string",
      "when": "string",
      "then": "string",
      "and": ["string", ...]
    }
  ],
  "test_cases": [
    {
      "id": "TC-001",
      "title": "string",
      "type": "Functional | Negative | Boundary | Security | Performance | API | UI",
      "priority": "High | Medium | Low",
      "preconditions": ["string", ...],
      "steps": ["string", ...],
      "expected_result": "string"
    }
  ],
  "test_data": [
    {
      "scenario": "string",
      "data": {"key": "value or description"}
    }
  ],
  "risk_summary": {
    "high_risk_areas": ["string", ...],
    "medium_risk_areas": ["string", ...],
    "low_risk_areas": ["string", ...]
  },
  "api_test_checklist": [
    {
      "endpoint": "string – e.g. POST /api/login",
      "checks": ["string", ...]
    }
  ],
  "cypress_skeleton": "string – complete Cypress test file as a JS string with describe/it blocks"
}

Important:
- Generate at least 8 test cases covering positive, negative, boundary, and security scenarios.
- Generate at least 3 acceptance criteria scenarios.
- The cypress_skeleton must be valid JavaScript with data-testid selectors and TODO comments.
- Do NOT invent data not inferable from the requirement; use TODO placeholders instead.
`.trim();

// ──────────────────────────────────────────────
// Clarification Prompt
// ──────────────────────────────────────────────

const buildClarifyPrompt = (input) => `
Analyse the following software requirement for ambiguities.

${contextBlock(input)}

Return a SINGLE valid JSON object:

{
  "requirement_summary": "string",
  "ambiguities": ["string", ...],
  "clarification_questions": ["string", ...],
  "business_rules": ["string", ...],
  "dependencies": ["string", ...]
}
`.trim();

// ──────────────────────────────────────────────
// Acceptance Criteria Prompt
// ──────────────────────────────────────────────

const buildAcceptanceCriteriaPrompt = (input) => `
Generate BDD-style Given-When-Then acceptance criteria for this requirement.

${contextBlock(input)}

Return a SINGLE valid JSON object:

{
  "acceptance_criteria": [
    {
      "scenario": "string",
      "given": "string",
      "when": "string",
      "then": "string",
      "and": ["string", ...]
    }
  ]
}

Generate a minimum of 5 scenarios covering happy paths, edge cases, 
and failure conditions.
`.trim();

// ──────────────────────────────────────────────
// Test Cases Prompt
// ──────────────────────────────────────────────

const buildTestCasesPrompt = (input) => `
Generate detailed, professional test cases for this requirement.

${contextBlock(input)}

Return a SINGLE valid JSON object:

{
  "test_cases": [
    {
      "id": "TC-001",
      "title": "string",
      "type": "Functional | Negative | Boundary | Security | Performance | API | UI",
      "priority": "High | Medium | Low",
      "preconditions": ["string", ...],
      "steps": ["string", ...],
      "expected_result": "string"
    }
  ]
}

Generate at least 10 test cases. Include:
- At least 3 positive / happy-path cases
- At least 3 negative / error cases
- At least 2 boundary / edge cases
- At least 1 security-related case
- At least 1 API-level case (if applicable)
`.trim();

// ──────────────────────────────────────────────
// Cypress Skeleton Prompt
// ──────────────────────────────────────────────

const buildCypressPrompt = (input) => `
Generate a Cypress test automation skeleton for this requirement.

${contextBlock(input)}

Return a SINGLE valid JSON object:

{
  "cypress_skeleton": "string – the full Cypress spec file content as JavaScript"
}

Rules for the skeleton:
- Use describe() / it() structure
- Use data-testid attribute selectors (cy.get('[data-testid="..."]'))
- Add TODO comments wherever a real selector or data value is needed
- Cover positive and negative flows
- Use beforeEach for setup
- Include meaningful assertions
- Do NOT claim this is production-ready; mark it as a skeleton
`.trim();

// ──────────────────────────────────────────────
// Compare Requirements Prompt
// ──────────────────────────────────────────────

const buildComparePrompt = ({ featureTitle, oldRequirement, newRequirement, domain, techStack }) => `
Perform a change impact analysis between two versions of a software requirement.

Feature title   : ${featureTitle || 'Not provided'}
Domain          : ${domain || 'Generic SaaS'}
Tech stack hints: ${techStack || 'Not specified'}

OLD REQUIREMENT:
"""
${oldRequirement}
"""

NEW REQUIREMENT:
"""
${newRequirement}
"""

Return a SINGLE valid JSON object:

{
  "summary_of_changes": "string – high-level description of what changed",
  "changed_areas": ["string", ...],
  "added_functionality": ["string", ...],
  "removed_functionality": ["string", ...],
  "modified_functionality": ["string", ...],
  "impacted_acceptance_criteria": [
    {
      "criterion": "string",
      "impact": "Added | Modified | Removed | Unaffected",
      "notes": "string"
    }
  ],
  "impacted_test_cases": [
    {
      "test_area": "string",
      "impact": "New | Update required | Obsolete | Unaffected",
      "notes": "string"
    }
  ],
  "regression_risk": {
    "level": "High | Medium | Low",
    "rationale": "string",
    "key_regression_areas": ["string", ...]
  },
  "recommended_actions": ["string", ...]
}
`.trim();

module.exports = {
  buildFullAnalysisPrompt,
  buildClarifyPrompt,
  buildAcceptanceCriteriaPrompt,
  buildTestCasesPrompt,
  buildCypressPrompt,
  buildComparePrompt,
};
