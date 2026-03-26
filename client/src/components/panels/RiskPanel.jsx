/**
 * panels/RiskPanel.jsx
 * Displays risk summary (high/medium/low) and test data suggestions.
 */

import CopyButton from '../CopyButton.jsx';
import './Panel.css';

const RISK_CONFIGS = [
  { key: 'high_risk_areas',   label: '🔴 High Risk Areas',   level: 'high'   },
  { key: 'medium_risk_areas', label: '🟡 Medium Risk Areas', level: 'medium' },
  { key: 'low_risk_areas',    label: '🟢 Low Risk Areas',    level: 'low'    },
];

export default function RiskPanel({ data }) {
  const risk = data.risk_summary || {};
  const testData = data.test_data || [];
  const hasRisk = RISK_CONFIGS.some((c) => risk[c.key]?.length);

  const copyText = RISK_CONFIGS.map(({ key, label }) =>
    risk[key]?.length
      ? `${label}\n${risk[key].map((r) => `- ${r}`).join('\n')}`
      : null
  )
    .filter(Boolean)
    .join('\n\n');

  return (
    <div className="panel">
      {/* Risk Summary */}
      <div className="panel-header">
        <h2 className="panel-title">⚠️ Risk Summary</h2>
        {hasRisk && <CopyButton text={copyText} label="Copy Risk Report" />}
      </div>

      {!hasRisk ? (
        <p className="panel-empty">No risk areas identified.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {RISK_CONFIGS.map(({ key, label, level }) => {
            const items = risk[key] || [];
            if (!items.length) return null;
            return (
              <div key={key} className="risk-section">
                <div className={`risk-section-title risk-${level}`}>{label}</div>
                {items.map((item, i) => (
                  <div key={i} className={`risk-item ${level}`}>
                    {item}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {/* Test Data */}
      {testData.length > 0 && (
        <>
          <div className="divider" />
          <div className="panel-section">
            <div className="panel-header">
              <h3 className="panel-title">📦 Test Data Suggestions</h3>
              <CopyButton
                text={() => JSON.stringify(testData, null, 2)}
                label="Copy JSON"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {testData.map((td, i) => (
                <div key={i} className="data-card">
                  <div className="data-card-header">{td.scenario || `Dataset ${i + 1}`}</div>
                  <div className="data-card-body">
                    {td.data && typeof td.data === 'object' ? (
                      <div className="data-grid">
                        {Object.entries(td.data).map(([k, v]) => (
                          <div key={k} className="data-row">
                            <span className="data-key">{k}</span>
                            <span className="data-val">
                              {typeof v === 'object' ? JSON.stringify(v) : String(v)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="data-val">{String(td.data)}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
