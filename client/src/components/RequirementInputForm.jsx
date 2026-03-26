/**
 * components/RequirementInputForm.jsx
 * Main input form for feature title, requirement, domain, and tech stack.
 * Includes sample requirement selector.
 */

import { useState, useCallback } from 'react';
import { SAMPLE_REQUIREMENTS, DOMAINS } from '../utils/sampleRequirements.js';
import './RequirementInputForm.css';

const DEFAULT_FORM = {
  featureTitle: '',
  requirement: '',
  domain: 'generic',
  techStack: '',
};

export default function RequirementInputForm({ onGenerate, isLoading }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [charCount, setCharCount] = useState(0);

  const update = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'requirement') setCharCount(value.length);
  }, []);

  const handleSampleSelect = useCallback((e) => {
    const sample = SAMPLE_REQUIREMENTS.find((s) => s.id === e.target.value);
    if (!sample) return;
    setForm({
      featureTitle: sample.featureTitle,
      requirement: sample.requirement,
      domain: sample.domain,
      techStack: sample.techStack,
    });
    setCharCount(sample.requirement.length);
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!form.requirement.trim()) return;
      onGenerate(form);
    },
    [form, onGenerate]
  );

  const handleClear = () => {
    setForm(DEFAULT_FORM);
    setCharCount(0);
  };

  const isValid = form.requirement.trim().length >= 10;

  return (
    <form
      className="req-form card"
      onSubmit={handleSubmit}
      id="requirement-form"
      aria-label="Requirement input form"
    >
      <div className="req-form-header">
        <h2 className="req-form-title">Requirement Input</h2>
        <p className="req-form-desc">
          Paste a vague requirement or user story and let AI produce your full QA artifact suite.
        </p>
      </div>

      {/* ── Sample Selector ─────────────────── */}
      <div className="form-group">
        <label className="form-label" htmlFor="sample-select">
          📂 Load Sample Requirement
        </label>
        <select
          id="sample-select"
          className="form-select"
          onChange={handleSampleSelect}
          defaultValue=""
        >
          <option value="" disabled>Select a demo requirement…</option>
          {SAMPLE_REQUIREMENTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-divider" />

      {/* ── Feature Title ────────────────────── */}
      <div className="form-group">
        <label className="form-label" htmlFor="feature-title">
          🏷️ Feature Title
        </label>
        <input
          id="feature-title"
          type="text"
          className="form-input"
          placeholder="e.g. Secure Login with MFA"
          value={form.featureTitle}
          onChange={(e) => update('featureTitle', e.target.value)}
          maxLength={120}
        />
      </div>

      {/* ── Requirement ──────────────────────── */}
      <div className="form-group">
        <label className="form-label" htmlFor="requirement-text">
          📝 Requirement / User Story <span className="required">*</span>
        </label>
        <textarea
          id="requirement-text"
          className="form-textarea"
          placeholder="Paste your requirement, user story, or acceptance criteria here…"
          value={form.requirement}
          onChange={(e) => update('requirement', e.target.value)}
          maxLength={8000}
          required
          rows={8}
        />
        <span className={`char-count ${charCount > 7000 ? 'warn' : ''}`}>
          {charCount} / 8,000
        </span>
      </div>

      {/* ── Domain ───────────────────────────── */}
      <div className="form-group">
        <label className="form-label" htmlFor="domain-select">
          🌐 Domain
        </label>
        <select
          id="domain-select"
          className="form-select"
          value={form.domain}
          onChange={(e) => update('domain', e.target.value)}
        >
          {DOMAINS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      {/* ── Tech Stack ───────────────────────── */}
      <div className="form-group">
        <label className="form-label" htmlFor="tech-stack">
          ⚙️ Tech Stack Hints
          <span className="form-hint"> (optional)</span>
        </label>
        <input
          id="tech-stack"
          type="text"
          className="form-input"
          placeholder="e.g. React, Node.js, PostgreSQL, Stripe"
          value={form.techStack}
          onChange={(e) => update('techStack', e.target.value)}
        />
      </div>

      {/* ── Actions ──────────────────────────── */}
      <div className="req-form-actions">
        <button
          id="generate-btn"
          type="submit"
          className="btn btn-primary btn-lg generate-btn"
          disabled={isLoading || !isValid}
        >
          {isLoading ? (
            <>
              <span className="spinner" />
              Generating...
            </>
          ) : (
            '⚡ Generate Full Analysis'
          )}
        </button>

        {(form.requirement || form.featureTitle) && !isLoading && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={handleClear}
          >
            Clear
          </button>
        )}
      </div>

      {!isValid && form.requirement.length > 0 && (
        <p className="form-validation-hint">
          Requirement must be at least 10 characters.
        </p>
      )}
    </form>
  );
}
