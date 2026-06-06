import React from 'react';
import { useSelector } from 'react-redux';
import Navbar from './components/Layout/Navbar';
import AnimatedBackground from './components/UI/AnimatedBackground';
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
    <div className="app-container">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-1 flex flex-col z-10 relative">
        {renderStepPage()}
      </main>
    </div>
  );
}

export default App;
