import React from 'react';
import { MotionConfig } from 'framer-motion';
import { useSelector } from 'react-redux';
import Navbar from './components/Layout/Navbar';
import LandingPage from './pages/LandingPage';
import UploadPage from './pages/UploadPage';
import ReviewPage from './pages/ReviewPage';
import TemplatePage from './pages/TemplatePage';
import PreviewPage from './pages/PreviewPage';
import ExportPage from './pages/ExportPage';

/**
 * Main application shell. Routes between wizard steps via Redux UI state.
 */
function App() {
  const currentStep = useSelector((state) => state.ui.step);

  const renderStepPage = () => {
    switch (currentStep) {
      case 'landing':
        return <LandingPage />;
      case 'upload':
        return <UploadPage />;
      case 'review':
        return <ReviewPage />;
      case 'template':
        return <TemplatePage />;
      case 'preview':
        return <PreviewPage />;
      case 'export':
        return <ExportPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.3 }}>
    <div className={currentStep === "landing" ? "app-container" : "app-container workspace"}>
      <Navbar />
      <main className="flex-1 flex flex-col z-10 relative">
        {renderStepPage()}
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;
