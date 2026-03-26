/**
 * panels/CypressPanel.jsx
 * Displays the generated Cypress test skeleton with syntax-like highlighting.
 */

import CopyButton from '../CopyButton.jsx';
import './Panel.css';

export default function CypressPanel({ data }) {
  const skeleton = data.cypress_skeleton || '';

  if (!skeleton) {
    return (
      <div className="panel">
        <p className="panel-empty">No Cypress skeleton was generated.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">🤖 Cypress Automation Skeleton</h2>
        <CopyButton text={skeleton} label="Copy Code" />
      </div>

      <div className="alert alert-info" style={{ marginBottom: 'var(--space-2)' }}>
        <span>ℹ️</span>
        <span>
          This is a <strong>skeleton</strong> for review and adaptation.
          Replace <code>TODO</code> placeholders with real selectors and data before running.
        </span>
      </div>

      <div className="cypress-code-block code-block">
        <pre tabIndex={0} aria-label="Cypress test skeleton">{skeleton}</pre>
      </div>
    </div>
  );
}
