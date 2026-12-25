/**
 * Centralized portfolio content file.
 * Edit this file to update personal details, links, skills, projects, education,
 * activities, and languages without touching UI components.
 */

export type NavSectionId = 'about' | 'skills' | 'projects' | 'education' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'tools' | 'soft';
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: 'crud-system' | 'responsive-websites';
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  /** Replace empty string with your live GitHub repository URL */
  githubUrl: string;
  /** Replace empty string with your live demo URL */
  demoUrl: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  details: string;
}

export interface ActivityItem {
  role: string;
  description: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'telegram';
  label: string;
  handle: string;
  /** Replace empty string with your actual profile URL */
  url: string;
}

export const portfolioData = {
  personal: {
    name: 'San Pheareak',
    brandWordmark: 'San Pheareak',
    title: 'IT Student | Web Developer',
    location: 'Phnom Penh, Cambodia',
    district: 'Boeng Salang, Toul Kork District, Phnom Penh',
    email: 'sanpheareak460@gmail.com',
    phone: '+855 096 565 8443',
    photoUrl: '/assets/aistudio/IMAGE_2026-12-25_12_00_10_8d143e41.jpg',
    photoAlt: 'Portrait of San Pheareak wearing a dark suit, white shirt, and navy tie',
    cvUrl: '/assets/aistudio/Cover_letter_cd136cdf.pdf',
    cvFileName: 'San_Pheareak_CV.pdf',
    heroSummary:
      'IT student at the Royal University of Phnom Penh building clean, responsive websites and PHP & MySQL CRUD systems. Seeking a web development internship or junior position.',
    seekingNote: 'Open to web development internships and junior roles in Phnom Penh.',
  },

  nav: [
    {id: 'about', label: 'About'},
    {id: 'skills', label: 'Skills'},
    {id: 'projects', label: 'Projects'},
    {id: 'education', label: 'Education'},
    {id: 'contact', label: 'Contact'},
  ] as NavItem[],

  about: {
    heading: 'About Me',
    paragraphs: [
      'I am an IT student at the Royal University of Phnom Penh (RUPP) with a passion for web development. I build responsive websites and CRUD systems. I am adaptable, quick to learn, and eager to gain real-world experience.',
    ],
    facts: [
      {label: 'University', value: 'Royal University of Phnom Penh (RUPP)'},
      {label: 'Focus', value: 'Responsive Websites & CRUD Systems'},
      {label: 'Location', value: 'Phnom Penh, Cambodia'},
      {label: 'Goal', value: 'Web Development Internship / Junior Position'},
    ],
  },

  skills: [
    {
      id: 'frontend',
      title: 'Front-end',
      description: 'Building clean, responsive layouts that work smoothly across screens.',
      items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    },
    {
      id: 'backend',
      title: 'Back-end',
      description: 'Server-side logic and structured database operations for web systems.',
      items: ['PHP', 'MySQL'],
    },
    {
      id: 'tools',
      title: 'Tools',
      description: 'Everyday office and documentation tools for organized project work.',
      items: ['Microsoft Word', 'Excel', 'PowerPoint'],
    },
    {
      id: 'soft',
      title: 'Soft Skills',
      description: 'Working clearly with others, staying organized, and solving problems.',
      items: ['Communication', 'Teamwork', 'Time Management', 'Critical Thinking'],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'crud-system',
      title: 'Product and User Management System',
      category: 'Web Application',
      description:
        'A CRUD system built with PHP and MySQL for managing product records and user accounts with structured create, read, update, and delete workflows.',
      highlights: [
        'Create, view, update, and delete product records',
        'Manage user entries with organized table views',
        'Connected to a relational MySQL database using PHP',
      ],
      technologies: ['PHP', 'MySQL'],
      githubUrl: '',
      demoUrl: '',
    },
    {
      id: 'responsive-websites',
      title: 'Responsive Websites',
      category: 'Front-end Development',
      description:
        'Responsive web pages developed with HTML, CSS, JavaScript, and Bootstrap, adapting cleanly across desktop, tablet, and mobile viewports.',
      highlights: [
        'Mobile-first layouts using Bootstrap grid and utilities',
        'Clean typography, spacing, and accessible navigation',
        'Interactive client-side behavior with JavaScript',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      githubUrl: '',
      demoUrl: '',
    },
  ] as ProjectItem[],

  education: [
    {
      period: '2024 to Present',
      title: 'Information Technology (IT)',
      institution: 'Royal University of Phnom Penh (RUPP)',
      details: 'Currently pursuing undergraduate studies in Information Technology.',
    },
    {
      period: '2023 to 2024',
      title: 'Completed Grade 12 (BacII)',
      institution: 'High School',
      details: 'Successfully completed upper secondary education (BacII).',
    },
  ] as EducationItem[],

  activities: [
    {
      role: 'Volunteer',
      description: 'Joined social workshops and knowledge-sharing programs.',
    },
  ] as ActivityItem[],

  languages: [
    {name: 'Khmer', level: 'Native'},
    {name: 'English', level: 'Basic'},
  ] as LanguageItem[],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Add your GitHub link',
      url: '',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Add your LinkedIn link',
      url: '',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      handle: 'Add your Telegram link',
      url: '',
    },
  ] as SocialLinkItem[],
};
