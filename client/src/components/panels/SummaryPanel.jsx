/**
 * panels/SummaryPanel.jsx
 * Displays: feature title, requirement summary, business rules, dependencies.
 */

import CopyButton from '../CopyButton.jsx';
import './Panel.css';

export default function SummaryPanel({ data }) {
  const hasSummary = data.requirement_summary;
  const hasRules = data.business_rules?.length;
  const hasDeps = data.dependencies?.length;

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">📋 Requirement Summary</h2>
        <CopyButton
          text={() => [
            data.feature_title,
            '',
            data.requirement_summary,
          ].join('\n')}
          label="Copy Summary"
        />
      </div>

      {data.feature_title && (
        <div className="pill-label mb-4">
          🏷️ {data.feature_title}
        </div>
      )}

      {hasSummary ? (
        <div className="summary-box">
          <p className="summary-text">{data.requirement_summary}</p>
        </div>
      ) : (
        <p className="panel-empty">No summary generated.</p>
      )}

      {hasRules && (
        <div className="panel-section">
          <h3 className="section-title">📐 Business Rules &amp; Assumptions</h3>
          <ul className="item-list">
            {data.business_rules.map((rule, i) => (
              <li key={i} className="item-list-item rule-item">
                <span className="item-icon">📌</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasDeps && (
        <div className="panel-section">
          <h3 className="section-title">🔗 Dependencies</h3>
          <ul className="item-list">
            {data.dependencies.map((dep, i) => (
              <li key={i} className="item-list-item">
                <span className="item-icon">→</span>
                <span>{dep}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
