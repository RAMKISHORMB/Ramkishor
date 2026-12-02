import React, { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

const Badge: React.FC<BadgeProps> = ({ children }) => {
  return (
    <div className="p-px text-xs text-slate-700 dark:text-cyan-100 font-normal border border-slate-200 dark:border-blue-500/25 line-clamp-1 overflow-hidden w-max rounded-lg hover:border-blue-500/50 dark:hover:border-cyan-400/60 transition-colors bg-slate-100/80 dark:bg-navy-850/90">
      <p className="px-2 py-0.5 rounded-md mx-auto font-mono text-[11px]">
        {children}
      </p>
    </div>
  );
};

export default Badge;
