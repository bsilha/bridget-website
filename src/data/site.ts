// Links and short copy used across the site. Edit here, not in components.
export const site = {
  name: 'Bridget Silha',
  url: 'https://bridgetsilha.com',
  title: 'Bridget Silha | AI Governance & Compliance',
  description:
    'AI compliance and governance professional who turns complex regulation into controls and tests AI systems against them. 8 years in campaign finance compliance; Georgetown MPP.',
  focus: ['AI governance', 'responsible AI', 'AI compliance and risk', 'civic tech'],
  currently: 'Senior Compliance Data Analyst at Aristotle in Washington, DC',
  resumeUrl: '/Bridget_Silha_Resume.pdf',
  calendarUrl: 'https://calendar.app.google/9ihLWw3LjqMUXzqz5',
  linkedinUrl: 'https://www.linkedin.com/in/bridget-silha/',
  githubUrl: 'https://github.com/bsilha',
  headshot: {
    // TODO(Phase 3): replace with an original file in src/assets so it is served from the site.
    src: 'https://img1.wsimg.com/isteam/ip/42d1f331-6306-467a-8bad-04eced35181e/DSC_6227_00001.png',
    alt: 'Portrait of Bridget Silha',
  },
};

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'AI work', id: 'featured' },
  { label: 'Experience', id: 'experience' },
  { label: 'Earlier work', id: 'projects' },
  { label: 'Beyond the data', id: 'beyond' },
  { label: 'Contact', id: 'contact' },
];

// Headline numbers, each taken directly from the résumé.
export const stats = [
  { value: '8 yrs', label: 'turning campaign finance law into requirements, controls, and documentation' },
  { value: '40+', label: 'federal and state jurisdictions tracked' },
  { value: '19 / 20', label: 'test answers fully correct for the AI research tool I built' },
  { value: '30,000+', label: 'FEC submissions made visible through dashboards I designed' },
];
