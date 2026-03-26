/**
 * App.jsx
 * Root application component.
 * Manages global state: analysis results, history, and active mode.
 */

import { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import RequirementInputForm from './components/RequirementInputForm.jsx';
import OutputTabs from './components/OutputTabs.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import CompareModePanel from './components/CompareModePanel.jsx';
import LoadingOverlay from './components/LoadingOverlay.jsx';
import ExportPanel from './components/ExportPanel.jsx';
import { runFullAnalysis } from './services/api.js';
import './styles/App.css';

const MAX_HISTORY = 10;

function App() {
  // ── State ────────────────────────────────────
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('qa-copilot-history') || '[]');
    } catch {
      return [];
    }
  });
  const [activeMode, setActiveMode] = useState('analyze'); // 'analyze' | 'compare' | 'history'
  const [lastInput, setLastInput] = useState(null);

  // ── Analysis handler ─────────────────────────
  const handleGenerate = useCallback(async (formData) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setLastInput(formData);

    try {
      const result = await runFullAnalysis(formData);
      setAnalysisResult(result);

      // Persist to history
      const entry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        featureTitle: formData.featureTitle || result.feature_title || 'Untitled',
        domain: formData.domain,
        input: formData,
        result,
      };

      setHistory((prev) => {
        const updated = [entry, ...prev].slice(0, MAX_HISTORY);
        localStorage.setItem('qa-copilot-history', JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleHistorySelect = useCallback((entry) => {
    setAnalysisResult(entry.result);
    setLastInput(entry.input);
    setActiveMode('analyze');
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem('qa-copilot-history');
  }, []);

  return (
    <div className="app">
      <Header
        activeMode={activeMode}
        onModeChange={setActiveMode}
        historyCount={history.length}
      />

      <main className="app-main">
        {activeMode === 'history' ? (
          <HistoryPanel
            history={history}
            onSelect={handleHistorySelect}
            onClear={handleClearHistory}
          />
        ) : activeMode === 'compare' ? (
          <CompareModePanel />
        ) : (
          <div className="app-layout">
            {/* ── Left: Input ─────────────────────── */}
            <aside className="input-sidebar">
              <RequirementInputForm
                onGenerate={handleGenerate}
                isLoading={isLoading}
              />
            </aside>

            {/* ── Right: Output ───────────────────── */}
            <section className="output-area">
              {error && (
                <div className="alert alert-error animate-in" role="alert">
                  <span>⚠️</span>
                  <div>
                    <strong>Generation Failed</strong>
                    <p style={{ marginTop: 4 }}>{error}</p>
                  </div>
                </div>
              )}

              {isLoading && <LoadingOverlay />}

              {!isLoading && !analysisResult && !error && (
                <div className="empty-state animate-in">
                  <div className="empty-state-icon">🤖</div>
                  <h3>AI QA Copilot is ready</h3>
                  <p>
                    Enter a requirement or pick a sample from the form,
                    then click <strong>Generate Full Analysis</strong> to produce
                    your QA artifact suite.
                  </p>
                </div>
              )}

              {!isLoading && analysisResult && (
                <div className="animate-in">
                  <ExportPanel data={analysisResult} lastInput={lastInput} />
                  <OutputTabs data={analysisResult} />
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
