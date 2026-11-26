import React from 'react';
import { motion } from 'framer-motion';

/**
 * Clean, Clerk-inspired button component.
 * Variants: primary (violet), secondary (light outline), danger, text
 */
const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  icon = null,
  iconPosition = 'right'
}) => {

  const variants = {
    primary: 'bg-[#322C26] hover:bg-[#453B32] text-white',
    secondary: 'bg-white hover:bg-[#F2EEE7] text-[#292620] shadow-[var(--shadow-sm)] border border-[#D9D1C7] hover:border-[#BFB2A5]',
    danger: 'bg-white hover:bg-[#FEF2F2] text-[#B33137] border border-[#FECACA] hover:border-[#B33137]/30',
    success: 'bg-white hover:bg-[#EDFCF2] text-[#217047] border border-[#A7F3D0] hover:border-[#217047]/30',
    text: 'bg-transparent text-[#524A42] hover:text-[#292620] hover:bg-[#F2EEE7]',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`min-h-10 px-4 py-2 rounded-lg font-medium text-[13px] inline-flex items-center justify-center gap-2 cursor-pointer select-none transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant] || variants.secondary} ${className}`}
    >
      {icon && iconPosition === 'left' && <span className="flex-shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0 flex items-center">{icon}</span>}
    </motion.button>
  );
};

export default Button;
