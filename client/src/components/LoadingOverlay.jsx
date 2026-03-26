/**
 * components/LoadingOverlay.jsx
 * Full-area loading state with animated status messages.
 */

import { useState, useEffect } from 'react';
import './LoadingOverlay.css';

const MESSAGES = [
  '🔍 Analysing requirement clarity...',
  '🧩 Identifying ambiguities and risks...',
  '✅ Generating acceptance criteria...',
  '🧪 Building test case suite...',
  '📦 Preparing test data suggestions...',
  '🤖 Writing Cypress automation skeleton...',
  '🔌 Composing API test checklist...',
  '📊 Finalising risk summary...',
];

export default function LoadingOverlay() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-overlay" role="status" aria-live="polite">
      <div className="loading-card card">
        <div className="loading-orb" aria-hidden="true" />
        <h3 className="loading-title">Generating QA Artifacts</h3>
        <p className="loading-message">{MESSAGES[msgIndex]}</p>
        <div className="loading-dots" aria-hidden="true">
          <span /><span /><span />
        </div>
        <p className="loading-hint">
          AI is producing your full QA artifact suite. This usually takes 10–30 seconds.
        </p>
      </div>
    </div>
  );
}
