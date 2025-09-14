
import { CVData } from './types';

export const cvData: CVData = {
  name: 'Jane Doe',
  title: 'Senior Software Engineer',
  summary: [
    "With over 8 years of experience, I specialize in building scalable and user-friendly web applications. My expertise lies in the React ecosystem, TypeScript, and modern backend technologies.",
    "I thrive in collaborative environments, transforming complex problems into elegant solutions. I am passionate about writing clean, efficient code and mentoring junior developers.",
    "Currently seeking new challenges where I can leverage my skills to create impactful digital experiences."
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Email', url: 'mailto:jane.doe@example.com' },
  ],
  skills: [
    { category: 'Languages', technologies: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'HTML5', 'CSS3'] },
    { category: 'Frontend', technologies: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'Vite', 'Webpack'] },
    { category: 'Backend', technologies: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'] },
    { category: 'Tools & DevOps', technologies: ['Git', 'Docker', 'CI/CD', 'Jest', 'AWS', 'Vercel'] },
  ],
  experiences: [
    {
      date: '2020 — Present',
      title: 'Senior Frontend Engineer',
      company: 'Innovatech Solutions',
      description: [
        'Led the development of a high-traffic e-commerce platform, improving performance by 30% and user engagement by 20%.',
        'Architected and implemented a new design system using React and Tailwind CSS, ensuring UI consistency across all products.',
        'Mentored a team of 4 junior developers, conducting code reviews and promoting best practices.',
      ],
      technologies: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Tailwind CSS', 'Jest'],
    },
    {
      date: '2017 — 2020',
      title: 'Software Engineer',
      company: 'Data Dynamics',
      description: [
        'Developed and maintained a real-time data visualization dashboard for enterprise clients.',
        'Collaborated with UX/UI designers to translate wireframes into responsive and interactive components.',
        'Contributed to the migration of a legacy monolithic application to a modern micro-frontend architecture.',
      ],
      technologies: ['React', 'JavaScript', 'Redux', 'D3.js', 'Node.js', 'Express'],
    },
     {
      date: '2015 — 2017',
      title: 'Junior Web Developer',
      company: 'Creative Web Co.',
      description: [
        'Built and shipped marketing websites for various clients using HTML, CSS, and JavaScript.',
        'Assisted in the development of a custom content management system (CMS).',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'MySQL'],
    },
  ],
  projects: [
    {
      title: 'AI-Powered Project Management Tool',
      description: 'A SaaS platform that uses natural language processing to help teams organize tasks, set deadlines, and track progress automatically from meeting transcripts.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Gemini API'],
      link: '#',
    },
    {
      title: 'Interactive Financial Portfolio Tracker',
      description: 'A web application that allows users to track their stock and cryptocurrency investments in real-time with beautiful charts and analytics.',
      technologies: ['React', 'Vite', 'Recharts', 'Node.js', 'MongoDB'],
      link: '#',
    },
    {
      title: 'E-Commerce Headless CMS Plugin',
      description: 'An open-source plugin for popular headless CMS platforms that simplifies product and inventory management for online stores.',
      technologies: ['TypeScript', 'Node.js', 'React', 'GraphQL'],
    },
  ],
  education: [
    {
        degree: 'B.S. in Computer Science',
        institution: 'University of Technology',
        date: '2011 — 2015'
    }
  ]
};
