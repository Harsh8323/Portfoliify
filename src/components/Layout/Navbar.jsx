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
    <header className="navigation">
      <button className="wordmark" onClick={() => dispatch(setStep('landing'))}>Portfoliify</button>
      {step === 'landing' ? (
        <>
          <nav className="studio-links" aria-label="Main navigation">
            <a href="#sample-portfolio">Templates</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <button className="studio-start" onClick={() => dispatch(setStep('upload'))}>Get started</button>
        </>
      ) : (
        <>
          <StepProgress currentStep={step} onStepClick={s => dispatch(setStep(s))} />
          <div className="session-tools">
            {name && <span>{name}</span>}
            <button onClick={handleReset}><RotateCcw size={16} /> Reset session</button>
          </div>
        </>
      )}
    </header>
  );
};
export default Navbar;
