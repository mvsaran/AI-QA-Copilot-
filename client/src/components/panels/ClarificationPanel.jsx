/**
 * panels/ClarificationPanel.jsx
 * Displays ambiguities and clarification questions.
 */

import CopyButton from '../CopyButton.jsx';
import './Panel.css';

export default function ClarificationPanel({ data }) {
  const ambiguities = data.ambiguities || [];
  const questions = data.clarification_questions || [];

  const copyText = () =>
    [
      '## Ambiguities',
      ...ambiguities.map((a) => `- ${a}`),
      '',
      '## Clarification Questions',
      ...questions.map((q) => `- ${q}`),
    ].join('\n');

  if (!ambiguities.length && !questions.length) {
    return (
      <div className="panel">
        <p className="panel-empty">No ambiguities or clarification questions identified.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">❓ Ambiguities &amp; Clarification</h2>
        <CopyButton text={copyText} label="Copy" />
      </div>

      {ambiguities.length > 0 && (
        <div className="panel-section">
          <h3 className="section-title">
            🔍 Identified Ambiguities
            <span className="count-badge" style={{ marginLeft: 8 }}>{ambiguities.length}</span>
          </h3>
          <ul className="item-list">
            {ambiguities.map((item, i) => (
              <li key={i} className="item-list-item">
                <span className="item-icon">⚠️</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {questions.length > 0 && (
        <div className="panel-section">
          <h3 className="section-title">
            💬 Clarification Questions
            <span className="count-badge" style={{ marginLeft: 8 }}>{questions.length}</span>
          </h3>
          <ul className="item-list">
            {questions.map((q, i) => (
              <li key={i} className="item-list-item">
                <span className="item-icon" style={{ color: 'var(--color-info)' }}>❓</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
