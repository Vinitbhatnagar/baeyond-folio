export const siteConfig = {
  name: 'BÆYOND',
  owner: 'Vinit Bhatnagar',
  role: 'Full-Stack Developer / Vibe Coder',
  email: 'vinit@example.com',
  location: 'India',
  tagline: 'Building digital worlds beyond the screen.',
  description:
    'BÆYOND is the portfolio of Vinit Bhatnagar — full-stack developer and vibe coder crafting immersive, cinematic web experiences.',
  social: {
    github: 'https://github.com/vinitbhatnagar',
    linkedin: 'https://www.linkedin.com/in/vinitbhatnagar',
    twitter: 'https://twitter.com/vinitbhatnagar',
  },
  projects: [
    {
      id: 'elephantum',
      name: 'Elephantum',
      description: 'Immersive digital experience platform.',
      url: '#',
    },
    {
      id: 'advance-quiz',
      name: 'Advance Quiz',
      description: 'Advanced quiz platform with rich interactions.',
      url: '#',
    },
    {
      id: 'ayodhya-fitness',
      name: 'Ayodhya Fitness',
      description: 'Fitness platform for Ayodhya.',
      url: '#',
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;