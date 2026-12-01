export const profile = {
  name: 'Jahleel Jackson',
  title: 'Systems Engineering · AI Systems · Executive Communication',
  email: 'jahleeljackson@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/jahleeljackson' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jahleeljackson' },
  ],
  bio: 'Systems Engineering student who builds AI systems and translates complex architectures into clear recommendations for executives and stakeholders. Experienced in multi-agent systems, applied ML, and turning operational problems into measurable technical solutions.',
  portraitSrc: '/portrait.webp',
  portraitAlt: 'Jahleel Jackson',
};

export const experience = [
  {
    role: 'AI Engineering Intern',
    org: 'Booz Allen Hamilton, Inc.',
    location: 'McLean, VA',
    dates: 'May 2026 – August 2026',
    bullets: [
      'Built production-oriented multi-agent AI systems using LLM orchestration, tool calling, and agent collaboration to support complex enterprise decision-making workflows.',
      'Designed human-in-the-loop governance, observability, and auditability features to support responsible enterprise AI adoption.',
      'Synthesized technical findings into executive-facing documentation and presentations, translating multi-agent architectures, risks, and implementation considerations into business implications.',
    ],
  },
  {
    role: 'ML Engineer — Google AE Embeddings for Data Center Impact',
    org: 'ML@UVA × Logistics Management Institute (Client Project)',
    location: 'Charlottesville, VA',
    dates: 'October 2025 – Present',
    bullets: [
      'Leveraging Google AlphaEarth geospatial embeddings to model and predict data center impacts on local real estate markets, regional energy consumption patterns, and demographic shifts.',
      'Developing embedding-based classifiers to detect the presence and operational footprint of data centers from satellite-derived geospatial signatures.',
    ],
  },
  {
    role: 'Product Design & Research Fellow — Presenter & Technical Lead',
    org: 'Product Design Incubator Fellowship, National Science Foundation Grant',
    location: 'Manassas, VA',
    dates: 'March 2025 – June 2025',
    bullets: [
      'Led technical design and development for a user-centered product backed by $12,000 in NSF funding.',
      'Built prototypes and presented to 100+ technology professionals and stakeholders for feedback.',
      'Collaborated with cross-functional teams and applied iterative development—skills directly applicable to agile ML product lifecycles.',
    ],
  },
];

export const education = [
  {
    school: 'University of Virginia | School of Engineering and Applied Sciences',
    degree: 'B.S. in Systems Engineering, Computer Science Minor',
    location: 'Charlottesville, VA',
    dates: 'May 2028',
    detail:
      'Relevant Courses: Data Structures & Algorithms; Computer Systems Organization; Foundations of ML; Linear Algebra; Discrete Mathematics; Human Machine Interface',
  },
  {
    school: 'Northern Virginia Community College | Honors Program',
    degree: 'Computer Science Major',
    location: 'Annandale, VA',
    dates: 'August 2024 – May 2025',
    detail: '',
  },
];

export const projects = [
  {
    name: 'Throughline - A social reading app',
    context: 'Independent Project',
    description:
      'A social reading app that allows users to share annotations and connect with others over books.',
  },
  {
    name: '[XGB]oosted [Orc]hestrator - Python CLI Tool',
    context: 'Independent Project',
    description:
      'Implemented a unified project and data management system with real-time metric monitoring, enabling reproducible ML experiments and streamlined configuration, tracking, and lifecycle management for supervised learning models.',
  },
  {
    name: 'Machine Learning Tutor Chatbot',
    context: 'Independent Project',
    description:
      'Developed a local tutor-like chatbot with retrieval-augmented generation for domain-specific ML guidance. Automated pipeline for real-time data scraping and knowledge base updates using APScheduler',
  },
];

export const skills = {
  languages: ['Python', 'JavaScript', 'Golang', 'Java', 'SQL'],
  technologies: [
    'Agentic Systems',
    'N8N',
    'FastAPI',
    'Flask',
    'Docker',
    'PostgreSQL',
    'PyTorch',
    'NumPy',
    'Pandas',
    'AWS',
    'Cloud Services',
    'APIs',
  ],
  consulting: [
    'Quantitative analysis',
    'Process analysis',
    'Client discovery',
    'Requirements gathering',
    'Stakeholder communication',
    'Technical presentations',
    'Recommendation development',
  ],
  certifications: [
    'Python for Data Science & AI (IBM)',
    'Mathematics for Machine Learning Specialization (Imperial College)',
    'Exploratory Data Analysis for Machine Learning (IBM)',
  ],
};

export const leadership = [
  'Education & Service Committee Chair, Iota Beta Chapter of Alpha Phi Alpha Fraternity, Inc.',
  'Man of the Year Award, Men of Character, Honor, and Ambition (MOCHA)',
];

/**
 * Add YouTube demos here.
 * youtubeId: the ID from https://www.youtube.com/watch?v=VIDEO_ID
 */
export const videos = [
  {
    title: 'Presentation and demo of throughline project',
    date: '2026-11-24',
    youtubeId: 'U5rbP8HdEeU',
    description: 'First iteration of throughline project',
  },
  {
    title: 'Literacy talk at elementary school',
    date: '2026-11-13',
    youtubeId: 'ing3JfdUqnc',
    description: 'Telling 5th graders a story about how reading changed my life',
  },
  {
    title: 'What you can expect to see on my portfolio',
    date: '2026-11-16',
    youtubeId: 'u2NlAEPPans',
    description: '',
  },
  {
    title: 'Project Demo of XGBoosted Orchestrator',
    date: '2025-12-31',
    youtubeId: 'I2gQX0WjA2M',
    description: '',
  },
  {
    title: 'Project Demo of Simplify AI',
    date: '2025-05-16',
    youtubeId: '9UntsA_riec',
    description: '',
  },
  {
    title: 'Project Demo of Book Recommendation System',
    date: '2025-05-09',
    youtubeId: 'vPV-n0q69PM',
    description: '',
  },
];

/**
 * External documents or write-ups (PDFs, Notion, blog posts, etc.)
 */
export const documents = [
  {
    title: 'Jahleel\'s Technical Resumé',
    date: '2026-11-17',
    href: '/tech_resume.pdf',
    type: 'PDF',
  },
  {
    title: 'Jahleel\'s Scholarship Resumé',
    date: '2026-1-01',
    href: 'https://docs.google.com/document/d/1eU0GwpB2oreyZBPmb2YQenO6ksdi9Ot-/edit?usp=sharing&ouid=112590625159079516858&rtpof=true&sd=true',
    type: 'Google Docs',
  }
];
