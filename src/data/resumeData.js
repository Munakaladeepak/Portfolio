export const PROFILE = {
  name: 'Munakala Deepak',
  handle: 'MUNAKALA_DEEPAK',
  role: 'AI Engineer | Python Backend Engineer | LLM & RAG Applications',
  specialties: [
    'AI Engineering',
    'Python Backend Systems',
    'LLM & RAG Pipelines',
    'Prompt Engineering',
    'FastAPI & REST APIs',
  ],
  location: 'India · Remote Ready',
  availability: 'Seeking Internships · AI Engineer & Python Backend Roles',
  summary:
    'Final-year B.Tech Computer Science student (CGPA 7.91, graduating 2027) specializing in AI Engineering, Python Backend Development, Prompt Engineering, and RAG applications. Built FinanceGPT during an AI internship at CodeTantra, along with Interview AI and data-driven Python systems using FastAPI, SQL, and Gemini API.',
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
    { label: 'AI Systems Built', value: '03+', sub: 'RAG, Python & Voice AI' },
    { label: 'Internship', value: 'AI Dev', sub: 'CodeTantra · 2 Mos' },
    { label: 'Core Stack', value: 'Python', sub: 'FastAPI · LangChain · Gemini' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    accent: 'teal',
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
    accent: 'indigo',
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
    accent: 'cyan',
    skills: ['React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'professional',
    label: 'Leadership & Soft Skills',
    accent: 'slate',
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
    role: 'Prompt Engineering & AI Developer Intern',
    company: 'CodeTantra',
    mode: 'Remote',
    duration: '2 Months',
    highlights: [
      'Developed FinanceGPT, a finance-focused GPT application, using Python-based prompt engineering and RAG.',
      'Built and curated the dataset for the RAG model, improving retrieval relevance and grounding of answers to finance queries.',
      'Engineered the end-to-end project pipeline covering data flow, model integration, and backend validation.',
    ],
    tags: ['Python', 'Prompt Engineering', 'RAG', 'Dataset Curation', 'Pipeline Engineering'],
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

export const MOCK_PROJECTS = [
  {
    id: 'mock-agent-mesh',
    code: 'LAB-04',
    isMock: true,
    title: 'Multi-Agent Research Mesh',
    category: 'Autonomous Agents (Concept)',
    stack: ['LangGraph', 'FastAPI', 'ChromaDB'],
    summary:
      'Placeholder slot for upcoming multi-agent orchestration system that coordinates specialized planner, retriever, and verifier agents.',
    bullets: [
      'Mock card holder ready for next LangGraph + FastAPI build.',
      'Designed to showcase stateful agent handoffs and tool calling.',
    ],
    pipeline: [
      { step: '01', name: 'Task Planner', detail: 'Decomposes complex goals into agent subtasks' },
      { step: '02', name: 'Vector Memory', detail: 'Shared ChromaDB context store' },
      { step: '03', name: 'Tool Execution', detail: 'FastAPI async worker nodes' },
      { step: '04', name: 'Synthesis', detail: 'Verified final brief generation' },
    ],
  },
  {
    id: 'mock-sql-copilot',
    code: 'LAB-05',
    isMock: true,
    title: 'Natural Language SQL Copilot',
    category: 'Data & Analytics (Concept)',
    stack: ['Python', 'PostgreSQL', 'Gemini API'],
    summary:
      'Placeholder slot for an analytics copilot that translates plain-English business questions into safe, validated PostgreSQL queries.',
    bullets: [
      'Mock card holder ready for upcoming analytics & SQL project.',
      'Includes schema-aware prompting and automated chart rendering.',
    ],
    pipeline: [
      { step: '01', name: 'Schema Context', detail: 'Extracts PostgreSQL table metadata' },
      { step: '02', name: 'NL-to-SQL', detail: 'Gemini generates parameterized SQL' },
      { step: '03', name: 'Safety Guard', detail: 'Read-only query validation layer' },
      { step: '04', name: 'Visual Insight', detail: 'Returns tabular & chart summaries' },
    ],
  },
  {
    id: 'mock-eval-studio',
    code: 'LAB-06',
    isMock: true,
    title: 'RAG Evaluation & Guardrails Lab',
    category: 'LLMOps & Testing (Concept)',
    stack: ['Pytest', 'Docker', 'Redis'],
    summary:
      'Placeholder slot for an automated LLM evaluation harness benchmarking retrieval precision, latency, and hallucination rates.',
    bullets: [
      'Mock card holder ready for upcoming LLMOps & evaluation suite.',
      'Containerized pipeline with Redis caching and CI/CD test gates.',
    ],
    pipeline: [
      { step: '01', name: 'Golden Dataset', detail: 'Curated Q&A benchmark pairs' },
      { step: '02', name: 'Batch Runner', detail: 'Dockerized Pytest evaluation suite' },
      { step: '03', name: 'Metric Scoring', detail: 'Context recall & faithfulness checks' },
      { step: '04', name: 'CI Gate', detail: 'GitHub Actions regression report' },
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
