import React from 'react';
import SectionContainer from './SectionContainer';
import { RESUME_DATA } from '../constants';
import { Calendar, Building, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <SectionContainer id="experience" title="Work Experience" subtitle="Professional Journey" bg="gray">
      <div className="max-w-4xl mx-auto relative px-4 sm:px-6">
        {/* Vertical Timeline Line */}
        <div className="absolute left-6 sm:left-10 top-4 bottom-0 w-px bg-slate-300 dark:bg-slate-700"></div>

        <div className="space-y-16">
          {RESUME_DATA.experience.map((exp) => (
            <div key={exp.id} className="relative pl-16 sm:pl-24">
              {/* Timeline Icon/Dot */}
              <div className="absolute left-6 sm:left-10 -translate-x-1/2 top-0 w-10 h-10 rounded-full bg-white dark:bg-slate-800 border-4 border-primary-100 dark:border-primary-900 text-primary-600 dark:text-primary-400 flex items-center justify-center shadow-sm z-10">
                <Briefcase size={18} />
              </div>

              <div className="flex flex-col gap-5">
                {/* Header Section: Title, Company, Date */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                  <div className="space-y-1">
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                      {exp.title}
                    </h4>
                    <div className="flex items-center gap-2 text-lg text-slate-600 dark:text-slate-400 font-medium">
                      <Building size={18} className="text-primary-500" />
                      {exp.company}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm w-fit self-start sm:self-auto">
                    <Calendar size={14} className="text-primary-500" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Description Card */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md dark:hover:border-slate-600 transition-all duration-300 group relative">
                   {/* Decorative arrow for desktop */}
                  <div className="hidden md:block absolute top-6 -left-2 w-4 h-4 bg-white dark:bg-slate-800 border-l border-b border-slate-100 dark:border-slate-700 transform rotate-45"></div>

                  <ul className="space-y-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0 group-hover:bg-primary-600 transition-colors" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
};

export default Experience;