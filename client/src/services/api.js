/**
 * services/api.js
 * Client-side API layer – all fetch calls to the backend.
 */

const BASE_URL = '/api/copilot';

const post = async (endpoint, body) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const json = await res.json();

  if (!res.ok || !json.success) {
    const message = json.error || `HTTP ${res.status}: ${res.statusText}`;
    throw new Error(message);
  }

  return json.data;
};

export const runFullAnalysis = (payload) => post('/full-analysis', payload);
export const runClarify = (payload) => post('/clarify', payload);
export const runAcceptanceCriteria = (payload) => post('/acceptance-criteria', payload);
export const runTestCases = (payload) => post('/test-cases', payload);
export const runCypress = (payload) => post('/cypress', payload);
export const compareRequirements = (payload) => post('/compare-requirements', payload);
