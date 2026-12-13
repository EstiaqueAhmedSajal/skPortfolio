import { Profile } from './models/profile.model';

export const PROFILE_DATA: Profile = {
  fullName: 'Sk. Estiaque Ahmed Sajal',
  role: 'Full Stack .NET Engineer',
  location: 'Savar, Dhaka, Bangladesh',
  availability: {
    isAvailable: false,
    statusText: 'Open to new opportunities',
  },
  headline: 'Building and modernizing enterprise ERP and recruitment platforms.',
  subheadline:
    'Full Stack .NET Engineer with 3+ years of experience in ASP.NET Core, Angular, Oracle, SQL Server, REST APIs, and event-driven integrations.',
  bio: [
    'I am a Full Stack .NET Engineer with 3+ years of experience building and modernizing enterprise ERP and recruitment platforms. I deliver business-critical workflows across merchandising, inventory, approvals, HR, and recruitment.',
    'My focus is on reusable frontend architecture, secure API design, database integrity, performance, and reliable IIS-based delivery. I am currently expanding into Flutter-based enterprise mobile applications and production-grade CI/CD automation.',
  ],
  email: 'sajalahmed147@gmail.com',
  photo: {
    src: '/images/profile.webp',
    alt: 'Portrait of Sk. Estiaque Ahmed Sajal',
    width: 800,
    height: 1000,
  },
  resumePath: '/resume/resume.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/EstiaqueAhmedSajal',
      handle: '@EstiaqueAhmedSajal',
    },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/estiaque', handle: 'in/estiaque' },
  ],
  highlights: [
    { label: 'Experience', value: '3+ years' },
    { label: 'Core Stack', value: 'ASP.NET Core · Angular · Oracle' },
    { label: 'Domain', value: 'Enterprise ERP & Recruitment' },
  ],
};
