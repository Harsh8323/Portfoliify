import React from 'react';

/**
 * Subtle atmospheric gradient wash behind the hero/landing area.
 * Inspired by Clerk's soft radial gradient backgrounds.
 */
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Soft warm gradient wash — barely visible atmospheric effect */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(108, 71, 255, 0.06) 0%, rgba(108, 71, 255, 0.02) 40%, transparent 70%)',
        }}
      />
      {/* Secondary subtle peach wash at bottom-right */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 80% 80%, rgba(255, 182, 120, 0.05) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
