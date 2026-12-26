// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
import logo from './assets/logo.svg'

export const SITE = {
  name: 'Corey Howell',
  role: 'Multidisciplinary Design ',
  email: 'johndoe@example.com',
  tagline: 'I design and build things, tell stories, and make objects that bring joy.',
  description:
    "I'm a multidisciplinary designer, maker, multimedia producer, and researcher exploring the intersection between humanity and technology. ",
  status: 'Currently open for work.',
  social: [
    { label: 'GitHub', href: 'https://github.com/your-username' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
    { label: 'X', href: 'https://x.com/your-username' },
    { label: 'X', href: 'https://x.com/your-username' },
  ],
  locale: 'en',
  logo
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Demo Reel', href: '/testAstroPage' },
  { label: 'About', href: '/about' },
] as const;
