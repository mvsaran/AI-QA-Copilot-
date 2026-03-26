/**
 * components/HistoryPanel.jsx
 * Shows previous analysis results stored in localStorage.
 */

import './HistoryPanel.css';

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch {
    return iso;
  }
};

const DOMAIN_ICONS = {
  generic: '🌐', ecommerce: '🛒', banking: '🏦',
  healthcare: '🏥', insurance: '🔒', logistics: '📦',
};

export default function HistoryPanel({ history, onSelect, onClear }) {
  if (!history.length) {
    return (
      <div className="history-panel container">
        <div className="empty-state">
          <div className="empty-state-icon">📂</div>
          <h3>No History Yet</h3>
          <p>Your previous analyses will appear here after you generate one.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-panel container">
      <div className="history-header">
        <h2 className="history-title">📂 Analysis History</h2>
        <button className="btn btn-ghost btn-sm" onClick={onClear}>
          🗑️ Clear All
        </button>
      </div>

      <div className="history-grid">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="history-card card card-elevated"
            role="button"
            tabIndex={0}
            onClick={() => onSelect(entry)}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(entry)}
            aria-label={`Load history: ${entry.featureTitle}`}
          >
            <div className="history-card-header">
              <span className="history-domain-icon">
                {DOMAIN_ICONS[entry.domain] || '🌐'}
              </span>
              <div className="history-card-meta">
                <p className="history-card-title">{entry.featureTitle || 'Untitled'}</p>
                <p className="history-card-date">{formatDate(entry.timestamp)}</p>
              </div>
            </div>

            <div className="history-card-stats">
              <span>
                🧪 {entry.result?.test_cases?.length || 0} tests
              </span>
              <span>
                ✅ {entry.result?.acceptance_criteria?.length || 0} criteria
              </span>
              <span className="history-domain-tag">{entry.domain}</span>
            </div>

            <div className="history-card-summary">
              {entry.result?.requirement_summary?.slice(0, 100) || '—'}…
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
