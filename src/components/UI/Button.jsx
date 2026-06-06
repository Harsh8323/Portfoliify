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
    primary: 'bg-[#6C47FF] hover:bg-[#5A38DB] text-white shadow-[0_1px_2px_rgba(0,0,0,0.12),0_0_0_1px_rgba(108,71,255,0.8)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.16),0_0_0_1px_rgba(90,56,219,0.9)]',
    secondary: 'bg-white hover:bg-[#F7F7F8] text-[#131316] shadow-[var(--shadow-sm)] border border-[#E8E8EC] hover:border-[#D9D9E0]',
    danger: 'bg-white hover:bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA] hover:border-[#EF4444]/30',
    success: 'bg-white hover:bg-[#EDFCF2] text-[#17B169] border border-[#A7F3D0] hover:border-[#17B169]/30',
    text: 'bg-transparent text-[#5E5F6E] hover:text-[#131316] hover:bg-[#F7F7F8]',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`px-4 py-2 rounded-lg font-medium text-[13px] inline-flex items-center justify-center gap-2 cursor-pointer select-none transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant] || variants.secondary} ${className}`}
    >
      {icon && iconPosition === 'left' && <span className="flex-shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0 flex items-center">{icon}</span>}
    </motion.button>
  );
};

export default Button;
