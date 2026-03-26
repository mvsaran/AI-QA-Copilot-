/**
 * panels/ApiChecklistPanel.jsx
 * Displays API endpoint test checklist items.
 */

import CopyButton from '../CopyButton.jsx';
import './Panel.css';

export default function ApiChecklistPanel({ data }) {
  const checklist = data.api_test_checklist || [];

  if (!checklist.length) {
    return (
      <div className="panel">
        <p className="panel-empty">No API test checklist generated for this requirement.</p>
      </div>
    );
  }

  const copyText = checklist
    .map(
      (api) =>
        `${api.endpoint}\n${(api.checks || []).map((c) => `  ☐ ${c}`).join('\n')}`
    )
    .join('\n\n');

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          🔌 API Test Checklist
          <span className="count-badge" style={{ marginLeft: 8 }}>
            {checklist.length} endpoint{checklist.length !== 1 ? 's' : ''}
          </span>
        </h2>
        <CopyButton text={copyText} label="Copy Checklist" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {checklist.map((api, i) => (
          <div key={i} className="api-endpoint">
            <div className="api-endpoint-header">
              {api.endpoint || `Endpoint ${i + 1}`}
            </div>
            <ul className="api-checks">
              {(api.checks || []).map((check, j) => (
                <li key={j} className="api-check-item">{check}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
