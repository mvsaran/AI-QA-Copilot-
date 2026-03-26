/**
 * components/CopyButton.jsx
 * Reusable copy-to-clipboard button with visual feedback.
 */

import { useState, useCallback } from 'react';
import { copyToClipboard } from '../utils/exportHelpers.js';

export default function CopyButton({ text, label = 'Copy', size = 'sm', className = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(typeof text === 'function' ? text() : text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [text]);

  return (
    <button
      type="button"
      className={`btn btn-${size} btn-ghost copy-btn ${copied ? 'copied' : ''} ${className}`}
      onClick={handleCopy}
      title={copied ? 'Copied!' : 'Copy to clipboard'}
    >
      {copied ? '✅ Copied' : `📋 ${label}`}
    </button>
  );
}
