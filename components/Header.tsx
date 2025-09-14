
import React from 'react';
import type { SocialLink } from '../types';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons/SocialIcons';

interface HeaderProps {
  name: string;
  title: string;
  summary: string[];
  socials: SocialLink[];
}

const SocialIcon: React.FC<{ name: SocialLink['name'] }> = ({ name }) => {
  switch (name) {
    case 'GitHub':
      return <GithubIcon />;
    case 'LinkedIn':
      return <LinkedinIcon />;
    case 'Email':
      return <MailIcon />;
    default:
      return null;
  }
};

const Header: React.FC<HeaderProps> = ({ name, title, summary, socials }) => {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">{name}</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          {title}
        </h2>
        {summary.map((paragraph, index) => (
          <p key={index} className="mt-4 max-w-xs leading-normal">
            {paragraph}
          </p>
        ))}
      </div>
      <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
        {socials.map((social, index) => (
          <li key={index} className="mr-5 shrink-0">
            <a
              className="block hover:text-slate-200 transition-colors duration-300"
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.name}
            >
              <span className="sr-only">{social.name}</span>
              <SocialIcon name={social.name} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Header;
