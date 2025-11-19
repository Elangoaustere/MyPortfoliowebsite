import React, { ReactNode } from 'react';

interface SectionContainerProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  bg?: 'white' | 'gray';
}

const SectionContainer: React.FC<SectionContainerProps> = ({ 
  id, 
  title, 
  subtitle, 
  children, 
  className = '', 
  bg = 'white' 
}) => {
  const bgClass = bg === 'gray' 
    ? 'bg-slate-50 dark:bg-slate-900' 
    : 'bg-white dark:bg-slate-950';

  return (
    <section id={id} className={`py-20 md:py-28 ${bgClass} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-2">
            {subtitle || 'Explore My'}
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <div className="w-20 h-1.5 bg-primary-500 mt-6 md:mx-auto rounded-full"></div>
        </div>
        {children}
      </div>
    </section>
  );
};

export default SectionContainer;