/**
 * panels/TestCasesPanel.jsx
 * Displays all test cases with collapsible cards, priority badges, and filters.
 */

import { useState, useMemo } from 'react';
import CopyButton from '../CopyButton.jsx';
import './Panel.css';

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };
const TYPE_COLORS = {
  Functional:   'var(--color-info)',
  Negative:     'var(--color-danger)',
  Boundary:     'var(--color-warning)',
  Security:     '#a78bfa',
  Performance:  '#fb923c',
  API:          '#34d399',
  UI:           '#f472b6',
};

function TestCaseCard({ tc }) {
  const [open, setOpen] = useState(false);

  const priorityClass = (tc.priority || 'Low').toLowerCase();
  const typeColor = TYPE_COLORS[tc.type] || 'var(--color-text-muted)';

  const copyText = [
    `${tc.id} – ${tc.title}`,
    `Type: ${tc.type} | Priority: ${tc.priority}`,
    `Preconditions: ${(tc.preconditions || []).join('; ')}`,
    `Steps:`,
    ...(tc.steps || []).map((s, i) => `  ${i + 1}. ${s}`),
    `Expected: ${tc.expected_result}`,
  ].join('\n');

  return (
    <div className="tc-card">
      <div
        className="tc-header"
        onClick={() => setOpen((o) => !o)}
        role="button"
        aria-expanded={open}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setOpen((o) => !o)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
          <span className="tc-id">{tc.id}</span>
          <span className="tc-title">{tc.title}</span>
        </div>
        <div className="tc-meta">
          <span className="tc-type" style={{ borderLeft: `3px solid ${typeColor}` }}>
            {tc.type}
          </span>
          <span className={`badge badge-${priorityClass}`}>{tc.priority}</span>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            {open ? '▲' : '▼'}
          </span>
        </div>
      </div>

      {open && (
        <div className="tc-body animate-in">
          {tc.preconditions?.length > 0 && (
            <div className="tc-subsection">
              <h5>Preconditions</h5>
              <ul className="item-list">
                {tc.preconditions.map((p, i) => (
                  <li key={i} className="item-list-item" style={{ padding: '8px 12px' }}>
                    <span className="item-icon">•</span>
                    <span style={{ fontSize: '0.875rem' }}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tc.steps?.length > 0 && (
            <div className="tc-subsection">
              <h5>Test Steps</h5>
              <ol className="tc-steps">
                {tc.steps.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>
          )}

          {tc.expected_result && (
            <div className="tc-subsection">
              <h5>Expected Result</h5>
              <div className="tc-expected">✅ {tc.expected_result}</div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <CopyButton text={copyText} size="sm" label="Copy Case" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function TestCasesPanel({ data }) {
  const testCases = data.test_cases || [];
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterType, setFilterType] = useState('All');

  const priorities = ['All', 'High', 'Medium', 'Low'];
  const types = ['All', ...new Set(testCases.map((tc) => tc.type).filter(Boolean))];

  const filtered = useMemo(() => {
    return testCases
      .filter((tc) => filterPriority === 'All' || tc.priority === filterPriority)
      .filter((tc) => filterType === 'All' || tc.type === filterType)
      .sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 3) - (PRIORITY_ORDER[b.priority] ?? 3));
  }, [testCases, filterPriority, filterType]);

  if (!testCases.length) {
    return (
      <div className="panel">
        <p className="panel-empty">No test cases generated.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          🧪 Test Cases
          <span className="count-badge" style={{ marginLeft: 8 }}>{filtered.length}/{testCases.length}</span>
        </h2>
        <CopyButton
          text={() =>
            testCases
              .map((tc) =>
                [
                  `${tc.id} – ${tc.title}`,
                  `Type: ${tc.type} | Priority: ${tc.priority}`,
                  `Steps: ${(tc.steps || []).join(' > ')}`,
                  `Expected: ${tc.expected_result}`,
                ].join('\n')
              )
              .join('\n\n')
          }
          label="Copy All"
        />
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Priority:</span>
        {priorities.map((p) => (
          <button
            key={p}
            className={`filter-chip ${filterPriority === p ? 'active' : ''}`}
            onClick={() => setFilterPriority(p)}
          >
            {p}
          </button>
        ))}
        <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginLeft: 8 }}>Type:</span>
        {types.map((t) => (
          <button
            key={t}
            className={`filter-chip ${filterType === t ? 'active' : ''}`}
            onClick={() => setFilterType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {filtered.length === 0 ? (
          <p className="panel-empty">No test cases match the selected filters.</p>
        ) : (
          filtered.map((tc, i) => <TestCaseCard key={tc.id || i} tc={tc} />)
        )}
      </div>
    </div>
  );
}
