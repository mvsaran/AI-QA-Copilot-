/**
 * components/Header.jsx
 * Application header with brand, mode switcher, and tagline.
 */

import './Header.css';

const NAV_MODES = [
  { id: 'analyze', label: '⚡ Analyze', title: 'Full QA Analysis' },
  { id: 'compare', label: '🔄 Compare', title: 'Requirement Change Impact' },
  { id: 'history', label: '📂 History', title: 'Previous Analyses' },
];

export default function Header({ activeMode, onModeChange, historyCount }) {
  return (
    <header className="header" role="banner">
      <div className="header-inner container">
        {/* Brand */}
        <div className="header-brand">
          <div className="header-logo" aria-hidden="true">🤖</div>
          <div className="header-title-group">
            <h1 className="header-title">AI QA Copilot</h1>
            <p className="header-subtitle">OpenAI-Powered Requirement-to-Test Automation</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="header-nav" aria-label="Mode navigation">
          {NAV_MODES.map((mode) => (
            <button
              key={mode.id}
              id={`nav-${mode.id}`}
              className={`nav-btn ${activeMode === mode.id ? 'active' : ''}`}
              onClick={() => onModeChange(mode.id)}
              title={mode.title}
            >
              {mode.label}
              {mode.id === 'history' && historyCount > 0 && (
                <span className="nav-badge">{historyCount}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
