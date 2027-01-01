import React from 'react';
import { motion as Motion } from 'motion/react';
import { TelegramIcon } from 'hugeicons-react';

const RajdootLogo = ({ 
  size = "md", // "sm" | "md" | "lg"
  showText = true, 
  showBadge = false, 
  className = "" 
}) => {
  const iconSizes = {
    sm: { icon: 20, text: "text-base" },
    md: { icon: 26, text: "text-lg" },
    lg: { icon: 36, text: "text-3xl" },
  };

  const currentSize = iconSizes[size] || iconSizes.md;

  return (
    <div className={`inline-flex items-center gap-2 cursor-pointer select-none group text-slate-900 ${className}`}>
      {/* Bare Hugeicon mark with micro-animation */}
      <Motion.div
        whileHover={{ scale: 1.1, x: 1, y: -1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 450, damping: 20 }}
        className="flex items-center justify-center shrink-0"
      >
        <TelegramIcon size={currentSize.icon} className="text-current" />
      </Motion.div>

      {/* Clean Uppercase Wordmark */}
      {showText && (
        <div className="flex items-center gap-2">
          <span className={`${currentSize.text} font-medium tracking-[0.06em] uppercase text-current leading-none`}>
            RAJDOOT
          </span>
          {showBadge && (
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-sky-50 text-sky-700 border border-sky-200">
              v2.4
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default RajdootLogo;
