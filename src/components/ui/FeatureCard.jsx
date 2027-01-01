import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  color = "sky",
  className = "",
  onClick,
  delay = 0
}) => {
  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-sky-500/10 text-sky-500",
      sky: "bg-sky-500/10 text-sky-500",
      yellow: "bg-amber-500/10 text-amber-500",
      green: "bg-emerald-500/10 text-emerald-500",
      purple: "bg-sky-500/10 text-sky-400",
      pink: "bg-pink-500/10 text-pink-500",
      indigo: "bg-sky-600/10 text-sky-500",
      red: "bg-red-500/10 text-red-500",
      orange: "bg-sky-500/10 text-sky-500",
      teal: "bg-teal-500/10 text-teal-500",
      cyan: "bg-cyan-500/10 text-cyan-500",
      gray: "bg-slate-500/10 text-slate-500"
    };
    return colors[color] || colors.sky;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`bg-white dark:bg-[#070c18] backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-slate-800 transition-colors ${className} shadow-sm`}
      whileHover={{ y: -5 }}
      onClick={onClick}
    >
      {icon && (
        <div className={`w-12 h-12 rounded-lg ${getColorClasses(color)} flex items-center justify-center mb-4`}>
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-neutral-900  mb-2">{title}</h3>
      {description && <div className="text-neutral-700 ">{description}</div>}
    </motion.div>
  );
};

export default FeatureCard; 