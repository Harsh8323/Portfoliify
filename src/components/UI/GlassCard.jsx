import React from 'react';
import { motion } from 'framer-motion';

/**
 * Elevated card component with Clerk-style multi-layer box shadows.
 * Replaces the old glassmorphism card with clean white elevation.
 */
const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  onClick = null,
  delay = 0
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3, ease: [0.22, 1, 0.36, 1],
        delay
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      onClick={onClick}
      className={`bg-white border-[0.5px] border-[#D9D1C7] rounded-xl overflow-hidden transition-colors duration-200 ${
        hoverEffect ? 'shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[#BFB2A5]' : 'shadow-[var(--shadow-sm)]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
