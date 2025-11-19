import React from 'react';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  const { name, title, summary, contact } = RESUME_DATA;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-bl from-primary-50 to-transparent dark:from-slate-900 dark:to-transparent opacity-50 rounded-bl-[100px]"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-64 h-64 bg-blue-50 dark:bg-slate-800 rounded-full opacity-40 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-primary-600 dark:text-primary-400 font-semibold tracking-wider uppercase text-sm">
                Resume / Portfolio
              </h2>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-tight">
                {name}
              </h1>
              <p className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 font-light">
                {title}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 text-slate-500 dark:text-slate-400 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-500" />
                <a href={`mailto:${contact.email}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-500" />
                <span>{contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-500" />
                <span>{contact.location}</span>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl text-lg">
              {summary}
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact"
                onClick={(e) => handleScroll(e, 'contact')}
                className="bg-primary-600 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200 dark:shadow-none flex items-center gap-2 cursor-pointer"
              >
                Contact Me <ArrowRight size={16} />
              </a>
              <a 
                href="#experience"
                onClick={(e) => handleScroll(e, 'experience')}
                className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-3 rounded-full font-medium hover:border-primary-300 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer"
              >
                View Experience
              </a>
            </div>
          </div>
          
          {/* Visual Element / Abstract Shape */}
          <div className="hidden lg:block relative w-80 h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-blue-600 rounded-[2rem] rotate-3 opacity-20 dark:opacity-40"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-blue-700 rounded-[2rem] -rotate-3 flex items-center justify-center shadow-2xl text-white p-8">
               <div className="text-center space-y-4">
                  <div className="text-6xl font-bold">5+</div>
                  <div className="text-xl font-medium opacity-90">Years Experience</div>
                  <div className="w-12 h-1 bg-white/30 mx-auto rounded-full"></div>
                  <div className="text-sm opacity-80">
                    Specializing in AWS, Azure, & Big Data
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;