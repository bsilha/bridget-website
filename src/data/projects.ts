// Featured work (AI governance) plus earlier analytical projects.

// The AI work section. Keep to what the résumé says: no details about individual test questions.
export const featured = {
  title: 'Campaign finance AI research tool',
  intro:
    'A Model Context Protocol (MCP) server, designed with Claude Code, that answers campaign finance questions for federal law plus New York, Georgia, and California (expanding to all 50 states), pulls live FEC API data, and generates federal filing deadlines.',
  test: {
    heading: 'Does it give the right answer?',
    result: { correct: 19, total: 20 },
    method:
      'I wrote 20 federal and state campaign finance questions with verifiable answers, then ran the tool against them.',
  },
  assess: {
    heading: 'Should it launch now?',
    points: [
      'Wrote an ethical risk assessment weighing the tool’s benefits, its potential harms, and the people relying on it, using Stanford’s Ethics Toolkit.',
      'Supported holding launch until after the 2026 midterms to limit election-season risk.',
    ],
  },
};

// "Selected work": the four projects a recruiter should see first. Facts from the résumé only.
export type Selected = {
  title: string;
  outcome: string;
  context: string;
  href: string;
  external?: boolean;
};

export const selected: Selected[] = [
  {
    title: 'Campaign finance AI research tool',
    outcome: '19 of 20 answers fully correct; launch held until after the 2026 midterms to limit election-season risk.',
    context: 'AI governance at Aristotle',
    href: '#featured',
  },
  {
    title: 'Georgia e-filing migration',
    outcome: 'Validated the new system months early; 35+ clients kept filing through the February 2026 deadline.',
    context: 'Regulatory compliance at Aristotle',
    href: '#experience',
  },
  {
    title: 'FEC reporting dashboards',
    outcome: 'A reporting database and Power BI and Tableau dashboards covering 30,000+ FEC submissions over 6 years.',
    context: 'Data and reporting at Aristotle',
    href: '#experience',
  },
  {
    title: 'Super PACs in the 2018 election',
    outcome: 'A machine learning model that predicts whether a political committee is a Super PAC.',
    context: 'Independent machine learning project',
    href: 'https://drive.google.com/file/d/1M68OZeIbnf3py4-obOblnNjLuUiNa2kX/view?usp=sharing',
    external: true,
  },
];

export type Project = {
  title: string;
  description: string;
  link: string;
  tags: string[];
  year?: string;
};

export const projects: Project[] = [
  {
    title: 'Making Cents of the Left and Right',
    description:
      'The relationship between candidate ideology and small-dollar contributions among House incumbents in the 2014 election.',
    link: 'https://repository.library.georgetown.edu/handle/10822/1062245',
    tags: ['Political finance', 'Research'],
  },
  {
    title: 'Southern Voting Systems Analysis',
    description:
      'How jurisdictions in Louisiana, Alabama, and Tennessee relied on vulnerable voting systems ahead of the November 2020 elections.',
    link: 'https://drive.google.com/file/d/1koH588omhVRFSwgScXnRo_58UFwnXf_R/view?usp=share_link',
    tags: ['Election security', 'Policy'],
  },
  {
    title: 'Customer Retention & Revenue Dashboard',
    description:
      'Customer behavior and revenue trends, analyzed to identify the drivers of retention and lost revenue for customer success teams.',
    link: 'https://drive.google.com/file/d/1tcrea0vdytoo6R0wyjpLRAy1O3a29o7y/view?usp=drive_link',
    tags: ['Dashboards', 'Business analytics'],
  },
  {
    title: 'Linear Regression in Power BI',
    description: 'An interactive least-squares regression in Power BI with user-adjustable parameters.',
    link: 'https://drive.google.com/file/d/1VyTn3tXntfmQlY4CR0bEo2piOweFCjZc/view?usp=drive_link',
    tags: ['Power BI', 'Statistics'],
  },
  {
    title: 'Multiple Regression: Housing Prices',
    description: 'A multiple regression in R and Power BI predicting house prices in King County, Washington.',
    link: 'https://drive.google.com/file/d/1V9-S_W78GgMU5ItQoC1YKKP5awqW-5wM/view?usp=drive_link',
    tags: ['R', 'Predictive modeling'],
  },
  {
    title: 'Spotify API Automation',
    description: 'A Python script that copies the weekly Discover playlist into a master playlist through the Spotify API.',
    link: 'https://github.com/bsilha/Spotify_Project',
    tags: ['Python', 'APIs'],
  },
];
