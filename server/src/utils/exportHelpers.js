/**
 * utils/exportHelpers.js
 * Server-side utilities to transform analysis JSON into Markdown.
 * Used when the backend is asked to pre-render exports (optional).
 * The client can also run its own version of these helpers.
 */

'use strict';

/**
 * Converts a full analysis result object into a Markdown document string.
 *
 * @param {object} data  – The parsed OpenAI response
 * @returns {string}     – Multi-section Markdown
 */
const toMarkdown = (data) => {
  const lines = [];

  const h1 = (t) => lines.push(`# ${t}\n`);
  const h2 = (t) => lines.push(`## ${t}\n`);
  const h3 = (t) => lines.push(`### ${t}\n`);
  const ul = (items) => (items || []).forEach((i) => lines.push(`- ${i}`));
  const br = () => lines.push('');

  h1(`AI QA Copilot Report – ${data.feature_title || 'Feature Analysis'}`);
  br();

  h2('Requirement Summary');
  lines.push(data.requirement_summary || '_Not provided_');
  br();

  if (data.ambiguities?.length) {
    h2('Ambiguities');
    ul(data.ambiguities);
    br();
  }

  if (data.clarification_questions?.length) {
    h2('Clarification Questions');
    ul(data.clarification_questions);
    br();
  }

  if (data.business_rules?.length) {
    h2('Business Rules / Assumptions');
    ul(data.business_rules);
    br();
  }

  if (data.acceptance_criteria?.length) {
    h2('Acceptance Criteria');
    (data.acceptance_criteria || []).forEach((ac) => {
      h3(ac.scenario || 'Scenario');
      lines.push(`- **Given:** ${ac.given}`);
      lines.push(`- **When:** ${ac.when}`);
      lines.push(`- **Then:** ${ac.then}`);
      (ac.and || []).forEach((a) => lines.push(`- **And:** ${a}`));
      br();
    });
  }

  if (data.test_cases?.length) {
    h2('Test Cases');
    (data.test_cases || []).forEach((tc) => {
      h3(`${tc.id} – ${tc.title}`);
      lines.push(`| Field | Value |`);
      lines.push(`|-------|-------|`);
      lines.push(`| Type | ${tc.type} |`);
      lines.push(`| Priority | ${tc.priority} |`);
      br();
      if (tc.preconditions?.length) {
        lines.push('**Preconditions:**');
        ul(tc.preconditions);
      }
      if (tc.steps?.length) {
        lines.push('**Steps:**');
        tc.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      }
      lines.push(`**Expected Result:** ${tc.expected_result}`);
      br();
    });
  }

  if (data.test_data?.length) {
    h2('Test Data');
    (data.test_data || []).forEach((td) => {
      h3(td.scenario || 'Dataset');
      lines.push('```json');
      lines.push(JSON.stringify(td.data, null, 2));
      lines.push('```');
      br();
    });
  }

  if (data.risk_summary) {
    h2('Risk Summary');
    const rs = data.risk_summary;
    if (rs.high_risk_areas?.length) {
      lines.push('### 🔴 High Risk');
      ul(rs.high_risk_areas);
      br();
    }
    if (rs.medium_risk_areas?.length) {
      lines.push('### 🟡 Medium Risk');
      ul(rs.medium_risk_areas);
      br();
    }
    if (rs.low_risk_areas?.length) {
      lines.push('### 🟢 Low Risk');
      ul(rs.low_risk_areas);
      br();
    }
  }

  if (data.api_test_checklist?.length) {
    h2('API Test Checklist');
    (data.api_test_checklist || []).forEach((api) => {
      h3(api.endpoint || 'Endpoint');
      ul(api.checks);
      br();
    });
  }

  if (data.cypress_skeleton) {
    h2('Cypress Automation Skeleton');
    lines.push('```javascript');
    lines.push(data.cypress_skeleton);
    lines.push('```');
    br();
  }

  return lines.join('\n');
};

module.exports = { toMarkdown };
