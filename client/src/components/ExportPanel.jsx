/**
 * components/ExportPanel.jsx
 * Export bar: JSON download, Markdown download, and copy all.
 */

import { exportAsJson, exportAsMarkdown, copyToClipboard } from '../utils/exportHelpers.js';
import { useState } from 'react';
import './ExportPanel.css';

export default function ExportPanel({ data, lastInput }) {
  const [copied, setCopied] = useState(false);

  const featureSlug = (data.feature_title || 'qa-analysis')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .slice(0, 40);

  const handleCopyAll = async () => {
    const json = JSON.stringify(data, null, 2);
    const ok = await copyToClipboard(json);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="export-panel" role="toolbar" aria-label="Export options">
      <div className="export-info">
        <span className="export-label">
          📄 <strong>{data.feature_title || 'Analysis Result'}</strong>
        </span>
        <span className="export-meta">
          {data.test_cases?.length || 0} test cases · {data.acceptance_criteria?.length || 0} acceptance criteria
        </span>
      </div>

      <div className="export-actions">
        <button
          id="export-json-btn"
          className="btn btn-secondary btn-sm"
          onClick={() => exportAsJson(data, `${featureSlug}.json`)}
          title="Download as JSON"
        >
          ⬇️ JSON
        </button>

        <button
          id="export-md-btn"
          className="btn btn-secondary btn-sm"
          onClick={() => exportAsMarkdown(data, `${featureSlug}.md`)}
          title="Download as Markdown"
        >
          ⬇️ Markdown
        </button>

        <button
          id="copy-all-btn"
          className={`btn btn-ghost btn-sm ${copied ? 'copied' : ''}`}
          onClick={handleCopyAll}
          title="Copy complete JSON to clipboard"
        >
          {copied ? '✅ Copied' : '📋 Copy JSON'}
        </button>
      </div>
    </div>
  );
}
