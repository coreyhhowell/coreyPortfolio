// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
import logo from './public/logo.svg'

export const SITE = {
  name: 'Corey Howell',
  role: 'Multidisciplinary Design ',
  email: 'coreyhhowell@gmail.com',
  tagline: 'I design and build things, tell stories, and make objects that bring joy.',
  description:
    "Multidisciplinary designer, maker, multimedia producer, and researcher exploring the intersection between humanity and technology. ",
  status: 'Currently looking for new opportunities',
  social: [
    { label: 'GitHub', href: 'https://https://github.com/coreyhhowell' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/coreyhhowell/' },
    { label: 'YouTube', href: 'https://https://www.youtube.com/@coreyhhowell' },
    { label: 'Vimeo', href: 'https://vimeo.com/coreyhhowell' },
    { label: 'Instagram', href: 'https://www.instagram.com/coreyhhowell' },
  ],
  locale: 'en',
  logo
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Video', href: '/video' },
  { label: 'About', href: '/about' },
] as const;
