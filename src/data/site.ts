// Links and short copy used across the site. Edit here, not in components.
export const site = {
  name: 'Bridget Silha',
  url: 'https://bridgetsilha.com',
  title: 'Bridget Silha | AI Governance & Compliance',
  description:
    'AI compliance and governance professional who turns complex regulation into controls and tests AI systems against them. 8 years in campaign finance compliance; Georgetown Master of Public Policy.',
  focus: ['AI governance', 'responsible AI', 'AI compliance and risk', 'civic tech'],
  role: 'Senior Compliance Data Analyst',
  employer: 'Aristotle',
  location: 'Washington, DC',
  offTheClock: 'BASE jumper, skydiver, and recipe tester',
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
  { label: 'Work', id: 'work' },
  { label: 'AI tool', id: 'featured' },
  { label: 'Experience', id: 'experience' },
  { label: 'About', id: 'about' },
  { label: 'Beyond the data', id: 'beyond' },
  { label: 'Contact', id: 'contact' },
];

// The hero's "governance chain". Each chain is ONE real project, and every step
// comes straight from the résumé, so each arrow is a cause-and-effect Bridget can defend.
export type ChainStep = { step: string; text: string };
export type Chain = { id: string; label: string; summary: string; steps: ChainStep[] };

export const chains: Chain[] = [
  {
    id: 'ai-tool',
    label: 'AI research tool',
    summary: 'An AI tool for campaign finance compliance, from the law to the launch decision.',
    steps: [
      { step: 'Rule', text: 'Federal campaign finance law, plus New York, Georgia, and California' },
      { step: 'Build', text: 'An AI assistant that answers compliance questions, pulls live data from the Federal Election Commission (FEC), and generates filing deadlines' },
      { step: 'Test', text: '20 federal and state questions with verifiable answers: 19 fully correct' },
      { step: 'Decide', text: 'Ethical risk assessment of benefits, harms, and stakeholders, then held launch until after the 2026 midterms' },
    ],
  },
  {
    id: 'georgia',
    label: 'Georgia e-filing migration',
    summary: 'The same method, before AI: a statewide system change with a hard deadline.',
    steps: [
      { step: 'Rule', text: 'Georgia moved to a new statewide e-filing system, with a February 2026 deadline' },
      { step: 'Build', text: 'Aristotle’s build for the new system' },
      { step: 'Test', text: 'Validated in the vendor’s test environment months early' },
      { step: 'Outcome', text: 'Launched with only minor issues, and 35+ clients filed on time' },
    ],
  },
];
