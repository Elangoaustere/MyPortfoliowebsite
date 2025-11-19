import React from 'react';
import SectionContainer from './SectionContainer';
import { RESUME_DATA } from '../constants';
import { Award, GraduationCap, CheckCircle } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <SectionContainer id="education" title="Education & Certifications" subtitle="Credentials" bg="gray">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Education Column */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-6 h-6 text-primary-600" />
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Education</h3>
          </div>
          
          {RESUME_DATA.education.map((edu) => (
            <div key={edu.id} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
               <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{edu.institution}</h4>
                  <span className="text-sm font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full whitespace-nowrap">
                    {edu.period}
                  </span>
               </div>
               <p className="text-slate-700 dark:text-slate-200 font-medium mb-2">{edu.degree}</p>
               {edu.details && (
                 <p className="text-slate-500 dark:text-slate-400 text-sm italic border-l-4 border-primary-200 dark:border-primary-700 pl-3">
                   {edu.details}
                 </p>
               )}
            </div>
          ))}
        </div>

        {/* Certifications Column */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-primary-600" />
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Certifications</h3>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <ul className="space-y-6">
              {RESUME_DATA.certifications.map((cert) => (
                <li key={cert.id} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:bg-green-600 group-hover:text-white transition-colors flex-shrink-0">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h5 className="text-base font-bold text-slate-800 dark:text-slate-200">{cert.name}</h5>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Verified Credential</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </SectionContainer>
  );
};

export default Education;