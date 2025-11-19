import React from 'react';
import SectionContainer from './SectionContainer';
import { RESUME_DATA } from '../constants';
import { Cloud, Code, Database, Cpu, GitBranch, Workflow, Layers } from 'lucide-react';

const getIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'cloud platforms': return <Cloud className="w-6 h-6" />;
    case 'programming': return <Code className="w-6 h-6" />;
    case 'databases': return <Database className="w-6 h-6" />;
    case 'data processing': return <Cpu className="w-6 h-6" />;
    case 'orchestration': return <Workflow className="w-6 h-6" />;
    case 'version control': return <GitBranch className="w-6 h-6" />;
    default: return <Layers className="w-6 h-6" />;
  }
};

const Skills: React.FC = () => {
  return (
    <SectionContainer id="skills" title="Technical Skills" subtitle="My Expertise">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {RESUME_DATA.skills.map((skillGroup, index) => (
          <div 
            key={index} 
            className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:border-primary-200 dark:hover:border-primary-700 hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary-50 dark:bg-slate-700 flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                {getIcon(skillGroup.category)}
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{skillGroup.category}</h4>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skillGroup.skills.map((skill, skillIndex) => (
                <span 
                  key={skillIndex} 
                  className="px-3 py-1.5 bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm rounded-md border border-slate-100 dark:border-slate-600 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
};

export default Skills;