/**
 * panels/AcceptanceCriteriaPanel.jsx
 * Displays Given-When-Then acceptance criteria cards.
 */

import CopyButton from '../CopyButton.jsx';
import './Panel.css';

const buildGherkin = (ac) =>
  [
    `Scenario: ${ac.scenario}`,
    `  Given ${ac.given}`,
    `  When  ${ac.when}`,
    `  Then  ${ac.then}`,
    ...(ac.and || []).map((a) => `  And   ${a}`),
  ].join('\n');

export default function AcceptanceCriteriaPanel({ data }) {
  const criteria = data.acceptance_criteria || [];

  if (!criteria.length) {
    return (
      <div className="panel">
        <p className="panel-empty">No acceptance criteria generated.</p>
      </div>
    );
  }

  const allGherkin = criteria.map(buildGherkin).join('\n\n');

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          ✅ Acceptance Criteria
          <span className="count-badge" style={{ marginLeft: 8 }}>{criteria.length}</span>
        </h2>
        <CopyButton text={allGherkin} label="Copy Gherkin" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {criteria.map((ac, i) => (
          <div key={i} className="ac-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <p className="ac-scenario">📌 Scenario: {ac.scenario}</p>
              <CopyButton text={buildGherkin(ac)} size="sm" label="" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div className="ac-row">
                <span className="ac-keyword">Given</span>
                <span className="ac-text">{ac.given}</span>
              </div>
              <div className="ac-row">
                <span className="ac-keyword">When</span>
                <span className="ac-text">{ac.when}</span>
              </div>
              <div className="ac-row">
                <span className="ac-keyword">Then</span>
                <span className="ac-text">{ac.then}</span>
              </div>
              {(ac.and || []).map((a, j) => (
                <div key={j} className="ac-row">
                  <span className="ac-keyword">And</span>
                  <span className="ac-text">{a}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
