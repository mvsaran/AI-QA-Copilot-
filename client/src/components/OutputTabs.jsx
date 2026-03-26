/**
 * components/OutputTabs.jsx
 * Tabbed panel container for all analysis output sections.
 */

import { useState } from 'react';
import SummaryPanel from './panels/SummaryPanel.jsx';
import ClarificationPanel from './panels/ClarificationPanel.jsx';
import AcceptanceCriteriaPanel from './panels/AcceptanceCriteriaPanel.jsx';
import TestCasesPanel from './panels/TestCasesPanel.jsx';
import RiskPanel from './panels/RiskPanel.jsx';
import ApiChecklistPanel from './panels/ApiChecklistPanel.jsx';
import CypressPanel from './panels/CypressPanel.jsx';
import './OutputTabs.css';

const TABS = [
  { id: 'summary',     label: '📋 Summary',     component: SummaryPanel },
  { id: 'clarify',     label: '❓ Clarification', component: ClarificationPanel },
  { id: 'criteria',    label: '✅ Acceptance',   component: AcceptanceCriteriaPanel },
  { id: 'tests',       label: '🧪 Test Cases',   component: TestCasesPanel },
  { id: 'risk',        label: '⚠️ Risks',        component: RiskPanel },
  { id: 'api',         label: '🔌 API',          component: ApiChecklistPanel },
  { id: 'cypress',     label: '🤖 Cypress',      component: CypressPanel },
];

export default function OutputTabs({ data }) {
  const [activeTab, setActiveTab] = useState('summary');

  const ActivePanel = TABS.find((t) => t.id === activeTab)?.component;

  return (
    <div className="output-tabs card">
      {/* Tab bar */}
      <div className="tabs" role="tablist" aria-label="Analysis output tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Panel */}
      <div
        id={`tabpanel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="tab-panel animate-in"
        key={activeTab}
      >
        {ActivePanel && <ActivePanel data={data} />}
      </div>
    </div>
  );
}
