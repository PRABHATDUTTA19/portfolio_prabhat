// Structured résumé data for Prabhat XP (on-screen CV and About Me window).
// Email and LinkedIn come from site settings (admin / data/site.json).

export const resume = {
  name: 'Prabhat Dutta',
  nickname: 'Prabhat',
  tagline: 'Software Developer | AI & Automation | Data Engineering',
  location: 'Bengaluru, India',

  summary:
    'Software developer focused on AI-powered automation, intelligent agents, data engineering and practical ' +
    'problem-solving. Technology Apprentice on the DAAS team at IQVIA, contributing across Validation, ETL, Mapping ' +
    'and Stage Load agents. Improves processing accuracy, resolves defects and applies AI to reduce repetitive work.',

  stats: [
    { n: '50→85%+', l: 'document-processing accuracy' },
    { n: '50→95%', l: 'Validation Agent accuracy' },
    { n: '30+', l: 'ETL defects resolved' },
    { n: '6x', l: 'faster SQL checking' },
  ],

  experience: [
    {
      title: 'Technology Apprentice | DAAS Team',
      org: 'IQVIA',
      location: 'Bengaluru, India',
      dates: 'Feb 2026 - Present',
      note: 'AI-powered data automation, intelligent agents and workflow optimisation.',
      bullets: [
        'Worked on complex document-processing workflows and logic improvements.',
        'Contributed to development and optimisation of intelligent agents across Validation, ETL, Mapping and Stage Load.',
        'Investigated processing issues, performed debugging and resolved technical defects.',
        'Explored AI-assisted approaches to improve manual workflows.',
        'Took ownership of assigned deliverables and supported work continuity when required.',
        'Currently allocated 100% bandwidth to Mapping Agent development.',
      ],
    },
  ],

  ventures: [],

  projects: [
    {
      title: 'Document Processing Logic Optimisation',
      org: 'IQVIA',
      location: 'Bengaluru',
      dates: '2026',
      bullets: [
        'Owned investigation of a major logic issue affecting processing accuracy.',
        'Improved reported accuracy from approximately 50% to over 85% over 2 to 3 months.',
      ],
    },
    {
      title: 'AI-Powered Validation Agent',
      org: 'IQVIA DAAS',
      location: 'Bengaluru',
      dates: '2026',
      bullets: [
        'Improved validation logic and troubleshooting on the Validation Agent.',
        'Raised reported validation accuracy from approximately 50% to 95%.',
      ],
    },
    {
      title: 'ETL Agent Defect Resolution',
      org: 'IQVIA DAAS',
      location: 'Bengaluru',
      dates: '2026',
      bullets: ['Resolved more than 30 defects affecting ETL data-processing reliability.'],
    },
    {
      title: 'AI-Assisted SQL Checking',
      org: 'IQVIA',
      location: 'Bengaluru',
      dates: '2026',
      bullets: [
        'Reduced SQL-checking time from about 30 minutes to about 5 minutes per dataset.',
        'Shared the approach with colleagues to improve team productivity.',
      ],
    },
    {
      title: 'Research Boy AI Analyzer',
      org: 'Personal',
      location: 'Remote',
      dates: '2025',
      bullets: ['Built an AI research agent with Relevance AI, Gemini and Firecrawl for structured profile overviews.'],
    },
  ],

  earlier: [
    'ATS Hackathon participant during IQVIA apprenticeship',
    'Intellidaas video-editing and content support',
  ],

  education: [
    {
      title: 'B.Tech, Mechanical Engineering',
      org: 'Vellore Institute of Technology (VIT)',
      location: 'India',
      dates: 'Sep 2021 - May 2025',
      note: '',
    },
  ],

  skills: [
    { label: 'Programming and data', items: ['Python', 'SQL', 'Power BI'] },
    { label: 'AI and automation', items: ['AI-assisted development', 'prompt engineering', 'workflow automation', 'intelligent agents'] },
    { label: 'Data engineering', items: ['ETL workflows', 'data validation', 'data mapping', 'document processing'] },
    { label: 'Professional', items: ['problem-solving', 'debugging', 'ownership', 'collaboration', 'communication'] },
  ],
  tools: ['Python', 'SQL', 'Power BI', 'AI-assisted development', 'prompt engineering'],
  languages: ['English', 'Hindi'],
  interests: [],

  highlights: [
    { key: 'su', title: 'Document processing accuracy', text: 'Improved reported accuracy from about 50% to over 85% on a large-scale processing workflow.' },
    { key: 'canopy', title: 'Validation Agent', text: 'Helped raise reported Validation Agent accuracy from about 50% to 95%.' },
    { key: 'sharpz', title: 'ETL Agent', text: 'Resolved 30+ defects while contributing to the ETL Agent.' },
    { key: 'research', title: 'AI-assisted SQL checking', text: 'Cut repetitive SQL checking from about 30 minutes to about 5 minutes per dataset.' },
  ],

  chips: ['Python', 'SQL', 'Power BI', 'Intelligent agents', 'ETL', 'Data mapping', 'Document processing', 'Prompt engineering', 'Debugging', 'Ownership'],
};

export default resume;
