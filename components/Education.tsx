
import React from 'react';
import type { EducationItem } from '../types';

interface EducationProps {
  education: EducationItem[];
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
        {children}
      </h2>
    </div>
);

const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <div>
      <SectionTitle>Education</SectionTitle>
      {education.map((edu, index) => (
        <div key={index} className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 animate-fade-in-up">
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
            <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2" aria-label={edu.date}>{edu.date}</header>
            <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200">
                    <div>
                        <span className="inline-block font-bold">{edu.degree}</span>
                    </div>
                    <div>
                        <div className="text-slate-400" aria-hidden="true">{edu.institution}</div>
                    </div>
                </h3>
            </div>
        </div>
      ))}
    </div>
  );
};

export default Education;
