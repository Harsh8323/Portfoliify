import React from 'react';

const STEPS = [
  { key: 'upload', label: 'Upload' },
  { key: 'review', label: 'Review' },
  { key: 'template', label: 'Template' },
  { key: 'preview', label: 'Preview' },
  { key: 'export', label: 'Export' },
];

/**
 * Clean horizontal breadcrumb step indicator.
 * Active step in violet, completed in dark, future in muted gray.
 */
const StepProgress = ({ currentStep, onStepClick }) => {
  const currentIdx = STEPS.findIndex(s => s.key === currentStep);

  if (currentStep === 'landing') return null;

  return (
    <div className="w-full flex items-center justify-center gap-1 select-none px-2 py-1">
      <div className="flex items-center gap-1">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < currentIdx;
          const isActive = idx === currentIdx;
          const isClickable = idx <= currentIdx;

          return (
            <React.Fragment key={step.key}>
              <button
                onClick={() => isClickable && onStepClick(step.key)}
                disabled={!isClickable}
                className={`transition-colors border-none bg-transparent outline-none flex items-center gap-1.5 px-2 py-1 rounded-md text-[12px] font-medium cursor-pointer ${
                  isActive
                    ? 'text-[#6C47FF] bg-[#F0ECFF]'
                    : isCompleted
                      ? 'text-[#131316] hover:bg-[#F7F7F8]'
                      : 'text-[#B5B5BD] cursor-not-allowed'
                }`}
              >
                {/* Step number circle */}
                <span className={`w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] font-semibold leading-none ${
                  isActive
                    ? 'bg-[#6C47FF] text-white'
                    : isCompleted
                      ? 'bg-[#131316] text-white'
                      : 'bg-[#E8E8EC] text-[#8E8EA0]'
                }`}>
                  {isCompleted ? '✓' : idx + 1}
                </span>
                <span className="hidden md:inline">{step.label}</span>
              </button>

              {/* Connector line */}
              {idx < STEPS.length - 1 && (
                <div className={`w-4 h-px ${idx < currentIdx ? 'bg-[#131316]' : 'bg-[#E8E8EC]'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepProgress;
