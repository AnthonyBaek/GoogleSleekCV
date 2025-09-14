
import React from 'react';
import type { SocialLink } from '../types';

interface FooterProps {
    socials: SocialLink[];
}

const Footer: React.FC<FooterProps> = ({ socials }) => {
  return (
    <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
      <p>
        This portfolio is built with <a href="https://react.dev/" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" target="_blank" rel="noreferrer">React</a> and <a href="https://tailwindcss.com/" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" target="_blank" rel="noreferrer">Tailwind CSS</a>, deployed on <a href="https://vercel.com/" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" target="_blank" rel="noreferrer">Vercel</a>. All text is set in the Inter typeface.
      </p>
    </footer>
  );
};

export default Footer;
