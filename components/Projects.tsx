
import React from 'react';
import type { Project } from '../types';
import { ArrowUpRightIcon } from './icons/SocialIcons';

interface ProjectsProps {
  projects: Project[];
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
        {children}
      </h2>
    </div>
);

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <div>
        <SectionTitle>Projects</SectionTitle>
        <ul className="group/list">
            {projects.map((project, index) => (
                <li key={index} className="mb-12 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                        <div className="z-10 sm:order-2 sm:col-span-6">
                            <h3>
                                <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base" href={project.link || '#'} target="_blank" rel="noreferrer noopener" aria-label={`${project.title} (opens in a new tab)`}>
                                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                                    <span>{project.title}
                                        <span className="inline-block">
                                           <ArrowUpRightIcon />
                                        </span>
                                    </span>
                                </a>
                            </h3>
                            <p className="mt-2 text-sm leading-normal">{project.description}</p>
                        </div>
                        <ul className="mt-2 flex flex-wrap z-10 sm:order-1 sm:col-span-8" aria-label="Technologies used">
                            {project.technologies.map((tech, techIndex) => (
                                <li key={techIndex} className="mr-1.5 mt-2">
                                    <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">{tech}</div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </li>
            ))}
        </ul>
    </div>
  );
};

export default Projects;
