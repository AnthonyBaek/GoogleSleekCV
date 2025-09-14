
import React from 'react';
import type { Experience as ExperienceType } from '../types';

interface ExperienceProps {
  experiences: ExperienceType[];
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
        {children}
      </h2>
    </div>
);


const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <div>
        <SectionTitle>Experience</SectionTitle>
        <ol className="group/list">
            {experiences.map((exp, index) => (
            <li key={index} className="mb-12 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                    <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2" aria-label={exp.date}>{exp.date}</header>
                    <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                            <div>
                                <span className="inline-block font-bold">{exp.title} · {exp.company}</span>
                            </div>
                        </h3>
                        <div className="mt-2 text-sm leading-normal">
                          {exp.description.map((desc, i) => (
                            <p key={i} className="mb-2">{desc}</p>
                          ))}
                        </div>
                        <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                            {exp.technologies.map((tech, techIndex) => (
                                <li key={techIndex} className="mr-1.5 mt-2">
                                    <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300 ">{tech}</div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </li>
            ))}
        </ol>
    </div>
  );
};

export default Experience;
