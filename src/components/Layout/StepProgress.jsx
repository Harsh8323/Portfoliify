import React from 'react';

const STEPS = [
  { key: 'upload', label: 'Upload' },
  { key: 'review', label: 'Review' },
  { key: 'template', label: 'Template' },
  { key: 'preview', label: 'Preview' },
  { key: 'export', label: 'Export' },
];

export default function StepProgress({ currentStep, onStepClick }) {
  const current = STEPS.findIndex(step => step.key === currentStep);
  return <nav className="step-index" aria-label="Portfolio builder">
    {STEPS.map(({key, label}, index) => (
      <button key={key} disabled={index > current} aria-current={index === current ? 'step' : undefined}
        onClick={() => onStepClick(key)}>
        <span>{String(index + 1).padStart(2, '0')}</span>{label}
      </button>
    ))}
  </nav>;
}
