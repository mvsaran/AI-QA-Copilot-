/**
 * components/CompareModePanel.jsx
 * Requirement change impact analyser UI.
 */

import { useState } from 'react';
import { compareRequirements } from '../services/api.js';
import { DOMAINS } from '../utils/sampleRequirements.js';
import { exportAsJson, exportAsMarkdown } from '../utils/exportHelpers.js';
import './CompareModePanel.css';

export default function CompareModePanel() {
  const [form, setForm] = useState({ featureTitle: '', oldRequirement: '', newRequirement: '', domain: 'generic' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const update = (field, val) => setForm((p) => ({ ...p, [field]: val }));

  const handleCompare = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await compareRequirements(form);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const RISK_COLOR = { High: 'var(--color-risk-high)', Medium: 'var(--color-risk-medium)', Low: 'var(--color-risk-low)' };
  const IMPACT_ICONS = { Added: '🟢', Modified: '🟡', Removed: '🔴', Unaffected: '⚪', 'New': '🟢', 'Update required': '🟡', 'Obsolete': '🔴' };

  return (
    <div className="compare-panel container">
      <div className="compare-header">
        <h2 className="compare-title">🔄 Requirement Change Impact Analyser</h2>
        <p className="compare-desc">
          Paste your old and new requirement. AI will identify changed areas,
          impacted acceptance criteria, test cases, and regression risk.
        </p>
      </div>

      <form className="compare-form card" onSubmit={handleCompare}>
        <div className="compare-inputs">
          <div className="form-group" style={{ gridColumn: '1/-1' }}>
            <label className="form-label" htmlFor="compare-title">Feature Title</label>
            <input id="compare-title" className="form-input" value={form.featureTitle}
              onChange={(e) => update('featureTitle', e.target.value)} placeholder="Feature name" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="old-req">
              📜 Old Requirement <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <textarea id="old-req" className="form-textarea" rows={8} required minLength={10}
              value={form.oldRequirement} onChange={(e) => update('oldRequirement', e.target.value)}
              placeholder="Paste the original / previous requirement…" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="new-req">
              ✨ New Requirement <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <textarea id="new-req" className="form-textarea" rows={8} required minLength={10}
              value={form.newRequirement} onChange={(e) => update('newRequirement', e.target.value)}
              placeholder="Paste the updated / new requirement…" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="compare-domain">Domain</label>
            <select id="compare-domain" className="form-select" value={form.domain}
              onChange={(e) => update('domain', e.target.value)}>
              {DOMAINS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>
        </div>

        <button id="compare-btn" type="submit" className="btn btn-primary btn-lg" disabled={loading}
          style={{ width: '100%' }}>
          {loading ? <><span className="spinner" /> Analysing Changes…</> : '🔄 Analyse Impact'}
        </button>
      </form>

      {error && (
        <div className="alert alert-error animate-in">
          <span>⚠️</span><span>{error}</span>
        </div>
      )}

      {result && (
        <div className="compare-results animate-in">
          {/* Header */}
          <div className="compare-results-header">
            <h3>Impact Analysis Results</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm"
                onClick={() => exportAsJson(result, 'impact-analysis.json')}>⬇️ JSON</button>
              <button className="btn btn-secondary btn-sm"
                onClick={() => exportAsMarkdown({ ...result, feature_title: form.featureTitle }, 'impact-analysis.md')}>⬇️ MD</button>
            </div>
          </div>

          {/* Summary */}
          <div className="card" style={{ borderLeft: '3px solid var(--color-accent)' }}>
            <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, color: 'var(--color-text-primary)' }}>
              {result.summary_of_changes}
            </p>
          </div>

          {/* Changed Areas */}
          {result.changed_areas?.length > 0 && (
            <div className="card">
              <h4 className="section-title">🔧 Changed Areas</h4>
              <ul className="item-list" style={{ marginTop: 12 }}>
                {result.changed_areas.map((c, i) => (
                  <li key={i} className="item-list-item"><span>•</span><span>{c}</span></li>
                ))}
              </ul>
            </div>
          )}

          {/* Impacted Acceptance Criteria */}
          {result.impacted_acceptance_criteria?.length > 0 && (
            <div className="card">
              <h4 className="section-title">✅ Impacted Acceptance Criteria</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
                {result.impacted_acceptance_criteria.map((ac, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: 12, padding: 12,
                    background: 'var(--color-surface-2)',
                    borderRadius: 'var(--radius-md)', alignItems: 'flex-start'
                  }}>
                    <span style={{ fontSize: '1rem', flexShrink: 0 }}>
                      {IMPACT_ICONS[ac.impact] || '⚪'}
                    </span>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--color-text-primary)' }}>
                        {ac.criterion}
                      </p>
                      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                        {ac.impact} — {ac.notes}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Regression Risk */}
          {result.regression_risk && (
            <div className="card" style={{
              borderLeft: `3px solid ${RISK_COLOR[result.regression_risk.level] || 'var(--color-warning)'}`,
            }}>
              <h4 className="section-title">⚠️ Regression Risk</h4>
              <div style={{ marginTop: 12 }}>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: RISK_COLOR[result.regression_risk.level] }}>
                  {result.regression_risk.level} Risk
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                  {result.regression_risk.rationale}
                </p>
                {result.regression_risk.key_regression_areas?.length > 0 && (
                  <ul className="item-list" style={{ marginTop: 8 }}>
                    {result.regression_risk.key_regression_areas.map((a, i) => (
                      <li key={i} className="item-list-item"><span>⚑</span><span>{a}</span></li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Recommended Actions */}
          {result.recommended_actions?.length > 0 && (
            <div className="card">
              <h4 className="section-title">💡 Recommended Actions</h4>
              <ul className="item-list" style={{ marginTop: 12 }}>
                {result.recommended_actions.map((a, i) => (
                  <li key={i} className="item-list-item">
                    <span style={{ color: 'var(--color-success)' }}>✓</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
