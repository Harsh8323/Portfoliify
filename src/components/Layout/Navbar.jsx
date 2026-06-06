import { useSelector, useDispatch } from 'react-redux';
import { setStep, resetUI } from '../../store/uiSlice';
import { resetResumeData } from '../../store/resumeSlice';
import StepProgress from './StepProgress';
import { RotateCcw } from 'lucide-react';

/**
 * Floating pill-style navbar inspired by Clerk.com's header.
 * Centered, rounded, semi-transparent with multi-layer shadows.
 */
const Navbar = () => {
  const dispatch = useDispatch();
  const step = useSelector((state) => state.ui.step);
  const name = useSelector((state) => state.resume.personalInfo.name);

  const handleReset = () => {
    if (window.confirm("Reset session and clear all data?")) {
      dispatch(resetResumeData());
      dispatch(resetUI());
      localStorage.removeItem('portfoliify_resume_data');
      localStorage.removeItem('portfoliify_ui_data');
    }
  };

  return (
    <header className="sticky top-3 z-50 px-4 md:px-6 select-none">
      <div
        className="max-w-4xl mx-auto rounded-xl flex items-center justify-between gap-4 px-4 py-2.5 md:py-2"
        style={{
          background: 'rgba(250, 250, 250, 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: 'var(--shadow-navbar)',
        }}
      >
        {/* Wordmark */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => dispatch(setStep('landing'))}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            {/* Simple geometric logo mark */}
            <div className="w-6 h-6 rounded-md bg-[#6C47FF] flex items-center justify-center">
              <span className="text-white text-[11px] font-bold leading-none">P</span>
            </div>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#131316]">
              Portfoliify
            </span>
          </div>

          {step !== 'landing' && (
            <>
              <div className="h-4 w-px bg-[#E8E8EC]" />
              <button
                onClick={handleReset}
                className="text-[12px] text-[#8E8EA0] hover:text-[#EF4444] px-2 py-1 rounded-md cursor-pointer font-medium transition-colors flex items-center gap-1.5 hover:bg-[#FEF2F2]"
              >
                <RotateCcw size={11} />
                <span>Reset</span>
              </button>
            </>
          )}
        </div>

        {/* Step Progress (desktop) */}
        {step !== 'landing' && (
          <div className="flex-1 max-w-md hidden md:block">
            <StepProgress currentStep={step} onStepClick={(s) => dispatch(setStep(s))} />
          </div>
        )}

        {/* Session indicator */}
        <div className="flex items-center gap-2">
          {name && step !== 'landing' && step !== 'upload' && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EDFCF2] text-[11px] font-medium text-[#17B169]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#17B169]" />
              <span>{name.split(' ')[0]}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile step progress */}
      {step !== 'landing' && (
        <div className="md:hidden mt-2 max-w-4xl mx-auto">
          <StepProgress currentStep={step} onStepClick={(s) => dispatch(setStep(s))} />
        </div>
      )}
    </header>
  );
};

export default Navbar;
