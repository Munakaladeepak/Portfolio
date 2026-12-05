export const PROFILE = {
  name: 'Munakala Deepak',
  handle: 'MUNAKALA_DEEPAK',
  role: 'AI & Analytics | Machine Learning | LLM and RAG Applications',
  specialties: [
    'Prompt Engineering',
    'RAG & Vector Pipelines',
    'Machine Learning Systems',
    'Voice AI Agents',
    'Full-Stack AI Apps',
  ],
  location: 'India · Remote Ready',
  availability: 'Seeking Cognizant GenC Next / GenC (AI & Analytics)',
  summary:
    'Final-year B.Tech Computer Science student (CGPA 7.91, graduating 2027) with a diploma in Computer Science Engineering and hands-on experience in Artificial Intelligence, Machine Learning, Prompt Engineering and Retrieval-Augmented Generation (RAG). Built a finance-focused GPT application as Team Lead during a prompt engineering internship, plus a bankruptcy prediction model and an AI voice interviewer. Strong in Python, SQL and data-driven problem solving. Seeking to join the Cognizant GenC Next / GenC program in AI & Analytics.',
  contact: {
    email: 'munakaladeepak@gmail.com',
    phone: '9652462235',
    linkedin: 'https://linkedin.com/in/mdeepak-7970b931a',
    linkedinLabel: 'linkedin.com/in/mdeepak-7970b931a',
    github: 'https://github.com/Munakaladeepak',
    githubLabel: 'github.com/Munakaladeepak',
    portfolio: 'https://portfolio-md-26.vercel.app',
    portfolioLabel: 'portfolio-md-26.vercel.app',
  },
  metrics: [
    { label: 'B.Tech CGPA', value: '7.91', sub: 'Graduating 2027' },
    { label: 'AI Systems Built', value: '03+', sub: 'RAG, ML & Voice AI' },
    { label: 'Internship Role', value: 'Lead', sub: 'CodeTantra · 2 Mos' },
    { label: 'Core Stack', value: 'LLM', sub: 'Python · LangChain · Gemini' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    accent: 'cyan',
    skills: [
      'Machine Learning',
      'Prompt Engineering',
      'Generative AI',
      'LLM Applications',
      'RAG',
      'LangChain',
      'LangGraph',
      'Vector Embeddings',
      'ChromaDB',
      'Gemini API',
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    accent: 'violet',
    skills: [
      'Python',
      'SQL',
      'Java',
      'JavaScript',
      'Data Structures',
      'Algorithms',
      'Object-Oriented Design',
    ],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    accent: 'emerald',
    skills: [
      'Data Collection & Curation',
      'Data Preprocessing',
      'Data Analysis',
      'Model Evaluation',
      'Streamlit',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & DevOps',
    accent: 'sky',
    skills: [
      'FastAPI',
      'Node.js',
      'REST APIs',
      'Redis',
      'Docker',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Pytest',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: 'fuchsia',
    skills: ['React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'professional',
    label: 'Leadership & Soft Skills',
    accent: 'amber',
    skills: [
      'Team Leadership',
      'Problem Solving',
      'Debugging',
      'Technical Documentation',
      'Project Coordination',
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'codetantra',
    role: 'Prompt Engineering Intern (Team Lead)',
    company: 'CodeTantra',
    mode: 'Remote',
    duration: '2 Months',
    highlights: [
      'Led a small team building FinanceGPT, a finance-focused GPT application, using Python-based prompt engineering and RAG.',
      'Built and curated the dataset for the RAG model, improving retrieval relevance and grounding of answers to finance queries.',
      'Managed the project pipeline end to end, covering data flow, model integration and task coordination across the team.',
    ],
    tags: ['Python', 'Prompt Engineering', 'RAG', 'Team Leadership', 'Dataset Curation'],
  },
];

export const PROJECTS = [
  {
    id: 'financegpt',
    code: 'SYS-01',
    title: 'FinanceGPT — Finance-Focused RAG Application',
    category: 'LLM & RAG Systems',
    stack: ['Python', 'Prompt Engineering', 'RAG'],
    summary:
      'A domain-specific finance assistant engineered with structured prompt templates and a curated financial knowledge base to deliver grounded, hallucination-resistant answers.',
    bullets: [
      'Designed prompts and a curated finance knowledge base so the model returns grounded, relevant answers to finance questions.',
      'Improved retrieval relevance through dataset curation and data-flow design across the RAG pipeline.',
    ],
    pipeline: [
      { step: '01', name: 'Finance Query', detail: 'User submits domain-specific financial question' },
      { step: '02', name: 'Curated KB & Chunking', detail: 'Cleaned & structured finance dataset indexed for search' },
      { step: '03', name: 'RAG Retrieval', detail: 'Top relevant context chunks retrieved with high relevance' },
      { step: '04', name: 'Grounded Generation', detail: 'Prompt-engineered LLM synthesizes cited, accurate output' },
    ],
  },
  {
    id: 'bankruptcy-prediction',
    code: 'SYS-02',
    title: 'AI Bankruptcy Prediction',
    category: 'Predictive Machine Learning',
    stack: ['Python', 'Machine Learning'],
    summary:
      'An end-to-end supervised machine learning pipeline built in Python to evaluate corporate financial indicators and predict company bankruptcy risk.',
    bullets: [
      'Built a machine learning model in Python to predict company bankruptcy risk from financial data.',
      'Prepared and analyzed the dataset, then trained and evaluated the model to assess prediction quality.',
    ],
    pipeline: [
      { step: '01', name: 'Financial Dataset', detail: 'Ingest & explore company financial ratios and indicators' },
      { step: '02', name: 'Preprocessing & EDA', detail: 'Clean missing values, scale features & analyze correlations' },
      { step: '03', name: 'Model Training', detail: 'Train classification algorithms on curated feature sets' },
      { step: '04', name: 'Risk Evaluation', detail: 'Benchmark prediction quality with evaluation metrics' },
    ],
  },
  {
    id: 'interview-ai',
    code: 'SYS-03',
    title: 'Interview AI — AI Voice Interviewer',
    category: 'Multimodal Voice AI',
    stack: ['Next.js', 'Vapi', 'Tailwind CSS', 'Gemini API'],
    summary:
      'An interactive real-time voice interviewer powered by Vapi and Google Gemini API that conducts role-specific mock interviews, grades responses, and produces tailored feedback.',
    bullets: [
      'Built an AI interviewer that runs voice interviews for a chosen role using the Gemini API and Vapi.',
      'Grades each interview and generates personalized improvement suggestions for the candidate.',
    ],
    pipeline: [
      { step: '01', name: 'Role Selection', detail: 'Candidate selects target role inside Next.js UI' },
      { step: '02', name: 'Vapi Voice Stream', detail: 'Low-latency bidirectional voice conversation engine' },
      { step: '03', name: 'Gemini Reasoning', detail: 'Dynamic follow-up questions & response analysis' },
      { step: '04', name: 'Grading & Feedback', detail: 'Structured scorecard + personalized improvement plan' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech, Computer Science',
    institution: 'Santhiram Engineering College',
    period: 'Apr 2024 – Jun 2027 (Expected)',
    detail: 'CGPA: 7.91',
    status: 'Final Year',
  },
  {
    degree: 'Diploma, Computer Science Engineering',
    institution: 'AVR & SVR College of Engineering & Technology',
    period: '2021 – 2024',
    detail: 'Completed Foundation in Computer Science & Engineering',
    status: 'Completed',
  },
];

export const CERTIFICATIONS = [
  { name: 'Java (Basic)', issuer: 'Verified Certification', badge: 'JAVA' },
  { name: 'Python (Basic)', issuer: 'Verified Certification', badge: 'PY' },
];

export const TERMINAL_PRESETS = [
  {
    cmd: 'whoami',
    label: 'Identity & Goal',
    source: 'resume.md :: Professional Summary',
    response:
      'Munakala Deepak — Final-year B.Tech CS student (CGPA 7.91, graduating 2027) with a Diploma in CSE. Focused on AI & Analytics, Machine Learning, Prompt Engineering, and RAG Applications. Currently seeking to join the Cognizant GenC Next / GenC program in AI & Analytics.',
  },
  {
    cmd: 'skills --ai',
    label: 'AI & ML Stack',
    source: 'resume.md :: Technical Skills',
    response:
      'AI/ML: Machine Learning, Prompt Engineering, Generative AI, LLM Applications, RAG, LangChain, LangGraph, Vector Embeddings, ChromaDB, Gemini API.\nData: Data Collection & Curation, Preprocessing, Analysis, Model Evaluation, Streamlit, PostgreSQL, MongoDB.',
  },
  {
    cmd: 'projects --all',
    label: 'Key AI Projects',
    source: 'resume.md :: Projects',
    response:
      '1) FinanceGPT — Finance-focused RAG app (Python, Prompt Engineering, RAG).\n2) AI Bankruptcy Prediction — Financial risk ML model (Python, Machine Learning).\n3) Interview AI — Real-time voice interviewer & grader (Next.js, Vapi, Tailwind CSS, Gemini API).',
  },
  {
    cmd: 'experience',
    label: 'Internship & Leadership',
    source: 'resume.md :: Experience',
    response:
      'Prompt Engineering Intern (Team Lead) at CodeTantra (Remote · 2 Months). Led a small team building FinanceGPT, curated the RAG dataset to boost retrieval relevance and grounding, and managed the end-to-end project pipeline.',
  },
  {
    cmd: 'contact',
    label: 'Contact Channels',
    source: 'resume.md :: Header',
    response:
      'Email: munakaladeepak@gmail.com\nPhone: 9652462235\nGitHub: github.com/Munakaladeepak\nLinkedIn: linkedin.com/in/mdeepak-7970b931a\nPortfolio: portfolio-md-26.vercel.app',
  },
];
