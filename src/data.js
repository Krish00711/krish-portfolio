// Single source of truth for verified portfolio content.
// Every metric, role, date, link, and technical detail is grounded in repository evidence.

export const PERSON = {
  name: 'Krish Sharma',
  role: 'AI & Full-Stack Engineer',
  location: 'VIT Chennai, Tamil Nadu',
  university: 'Vellore Institute of Technology, Chennai',
  degree: 'B.Tech in Computer Science and Engineering',
  period: '2024–2028',
  cgpa: '9.39 / 10',
  email: 'krishnasharmabcgp9@gmail.com',
  github: 'https://github.com/Krish00711',
  linkedin: 'https://www.linkedin.com/in/krish-sharma-a4272b238/',
  resume: 'https://drive.google.com/file/d/1TdDaANJc6xOgYrTZyg2w11zh5C2W7hdg/view?usp=sharing',
  availability: 'Open to software engineering & AI/ML internships',
}

export const NAV = [
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Contact', to: '/contact' },
]

export const ABOUT = {
  lead: "I'm a B.Tech CSE student at VIT Chennai who enjoys building systems end to end — from retrieval pipelines and agent memory controllers to ML services and the interfaces people actually use.",
  paragraphs: [
    "My work sits at the intersection of applied AI and dependable full-stack engineering. I like understanding the underlying constraint first — how a document should be chunked, when an agent should forget a fact, or what happens when a model's confidence isn't high enough — before writing the surrounding API and frontend.",
    'During my Summer 2026 internship at Quantumard, I built Verity, an AI customer support and ticketing platform. Alongside coursework and personal builds, I served as CTO for DomeLink (2nd place at the Quantumard National Hackathon 2026) and co-founded Viscova, an AI-native application security startup.',
  ],
  principles: [
    {
      number: '01',
      title: 'Ground every answer',
      body: 'Whether citing knowledge-base chunks in Verity or noting an R² of 0.13 on The Covers score model, honesty about what a system can and cannot prove matters more than flashy demos.',
    },
    {
      number: '02',
      title: 'Design the full loop',
      body: 'A model sitting in a notebook is half a product. I build the ingestion scripts, API contracts, auth, vector/document storage, and client UI so the whole system works coherently.',
    },
    {
      number: '03',
      title: 'Choose clarity over hype',
      body: 'In MemAge, explicit ADD, UPDATE, DELETE, and NOOP operations beat dumping everything into a vector store. In GestALT, deterministic scoring beats vague feedback.',
    },
  ],
}

export const PROJECTS = [
  {
    slug: 'verity',
    index: '01',
    name: 'Verity',
    category: 'AI / RAG / Backend',
    tag: 'AI · RAG · BACKEND',
    year: '2026',
    role: 'AI/ML Intern — Quantumard',
    color: '#7fa6c9',
    featured: true,
    line: 'Customer support that answers from a company\u2019s own knowledge, and hands the chat to a human when it can\u2019t.',
    overview:
      'Built as an AI/ML internship project at Quantumard (Summer 2026), Verity is a multi-tenant customer support and ticketing platform powered by hybrid retrieval-augmented generation. Every query is scoped strictly to the owning company across vector search, post-retrieval filtering, and lexical BM25 matching.',
    problem:
      'Automated support bots routinely hallucinate policies or leak context when documents are searched carelessly. Support teams also need a clean handoff to human agents whenever the knowledge base does not contain a grounded answer.',
    whyItMatters:
      'Real customer support requires tenant isolation, verifiable citations, and predictable escalation — not open-ended chat generation.',
    implementation:
      'Uploaded articles and files are split first by markdown/document headers and then into 700-character chunks with 100-character overlap. Embeddings generated with mistral-embed live in ChromaDB alongside a BM25 index. At query time, dense retrieval pulls the top 12 candidates and BM25 pulls the top 12; reciprocal rank fusion (k = 60) merges them into the top 5 passages before Mistral generates a cited response or escalates the conversation into a ticket stored in Supabase.',
    stack: ['FastAPI', 'React', 'Supabase', 'ChromaDB', 'Mistral', 'BM25'],
    pipeline: [
      { t: 'Upload', s: 'articles and files' },
      { t: 'Chunk', s: 'headers, then 700 chars / 100 overlap' },
      { t: 'Index', s: 'mistral-embed in Chroma + BM25' },
      { t: 'Retrieve', s: 'dense top 12 + BM25 top 12' },
      { t: 'Fuse', s: 'reciprocal rank fusion, top 5' },
      { t: 'Answer', s: 'cited, or escalate to a ticket' },
    ],
    facts: [
      ['700 / 100', 'chunk size / overlap'],
      ['12 + 12', 'candidates per retriever'],
      ['k = 60', 'rank fusion constant'],
      ['19', 'backend tests'],
    ],
    challenges: [
      'Enforcing tenant isolation across three separate layers: inside the ChromaDB vector query, again in post-retrieval filtering, and inside the BM25 subset.',
      'Avoiding misleading confidence percentages by keeping the escalation gate binary: either a grounded, cited answer or an explicit handoff to a support ticket.',
    ],
    notes: [
      'Retrieval is scoped per company in the vector query, again after retrieval, and in the BM25 subset.',
      'Confidence is binary: a grounded answer, or an escalation. There is no calibrated score.',
      'A cross-encoder reranker exists in the code but is not in the retrieval path yet.',
      'Built as an AI/ML internship project (2026).',
    ],
    links: [['GitHub', 'https://github.com/Krish00711/verity-knows-support']],
  },
  {
    slug: 'memage',
    index: '02',
    name: 'MemAge',
    category: 'AI Agents / Memory',
    tag: 'AI AGENTS · MEMORY',
    year: '2026',
    role: 'Controller & LLM Client (Team of 3)',
    color: '#e49e62',
    featured: true,
    line: 'Long-term memory for LLM agents. A controller decides, for every new fact, whether to add, update, delete or ignore it.',
    overview:
      'MemAge is a BCSE306L course project developed with three contributors to explore structured, selective long-term memory for conversational LLM agents. Instead of blindly appending every turn to a vector database, a dedicated controller scores incoming facts and executes explicit state transitions.',
    problem:
      'Unbounded memory logs quickly fill with duplicate, outdated, or contradictory statements, degrading retrieval relevance and wasting context-window tokens.',
    whyItMatters:
      'Long-running agents need deterministic lifecycle rules — knowing when to keep a preference, overwrite a changed fact, prune stale noise, or leave memory untouched.',
    implementation:
      'Candidate facts extracted from conversation are evaluated across four scoring signals: importance, time, contradiction, and pressure. The controller maps each decision to ADD, UPDATE, DELETE, or NOOP across a tiered store — 20 short-term (STM) slots, 100 mid-term (MTM) slots, and promotion to long-term memory (LTM) after 3 uses. Retrieval applies coarse lookup, LLM reranking, and strict token-budget packing.',
    stack: ['Python', 'ChromaDB', 'Gemini / Groq / Mistral'],
    pipeline: [
      { t: 'Extract', s: 'candidate facts from chat' },
      { t: 'Score', s: 'importance, time, contradiction, pressure' },
      { t: 'Decide', s: 'ADD · UPDATE · DELETE · NOOP' },
      { t: 'Store', s: 'STM 20, MTM 100, LTM after 3 uses' },
      { t: 'Retrieve', s: 'coarse, LLM rerank, token budget' },
    ],
    facts: [
      ['4', 'scoring signals'],
      ['20 / 100', 'short / mid-term slots'],
      ['82', 'controller + retry tests, offline'],
      ['582', 'test functions in the repo'],
    ],
    challenges: [
      'Designing the controller and multi-provider LLM client (Gemini / Groq / Mistral) to remain testable completely offline with 82 dedicated controller and retry tests.',
      'Keeping benchmark honesty intact: wiring LoCoMo and LongMemEval evaluation harnesses without publishing unverified accuracy claims.',
    ],
    notes: [
      'A BCSE306L course project with three contributors. I built the controller and the LLM client; Aryan Sanjai built extraction and the tiered store; Adarsh Sharma built retrieval and the evaluation harness.',
      'The benchmark runner (LoCoMo, LongMemEval) is in the repo, but no results are published yet, so there is no accuracy claim.',
    ],
    links: [['GitHub', 'https://github.com/Krish00711/MemAge']],
  },
  {
    slug: 'edge',
    index: '03',
    name: 'E.D.G.E',
    category: 'Mobile / ML Systems',
    tag: 'MOBILE · ML',
    year: '2026',
    role: 'Co-creator (with Lalitya Dodla)',
    color: '#d9785f',
    featured: true,
    line: 'Early Detection & Guidance Engine: a mobile app that scores student burnout risk and gives mentors an early signal.',
    overview:
      'E.D.G.E connects students, mentors, and administrators across 23 React Native (Expo) screens backed by a 202-handler Express API, MongoDB, real-time sockets, push notifications, and a separate Flask ML inference service.',
    problem:
      'Student burnout often goes unnoticed until academic or personal performance drops sharply. Mentors lack a structured, role-aware check-in workflow that highlights elevated risk early.',
    whyItMatters:
      'Pairing regular mobile check-ins with a dedicated inference service and mentor notifications illustrates how ML scoring integrates cleanly into a full multi-role application.',
    implementation:
      'Students submit check-ins through the Expo mobile app. The Express backend enforces JWT authentication and role access, forwards 24 input signals to a Flask /predict endpoint running a RandomForest + XGBoost voting ensemble, classifies risk as low, moderate, or high, and broadcasts alerts via Socket updates and push notifications.',
    stack: ['Expo', 'React Native', 'Express', 'MongoDB', 'Flask', 'XGBoost'],
    pipeline: [
      { t: 'Check-in', s: 'student submits signals' },
      { t: 'API', s: 'Express, JWT, roles' },
      { t: 'Predict', s: 'Flask /predict, 24 signals' },
      { t: 'Ensemble', s: 'RandomForest + XGBoost vote' },
      { t: 'Risk', s: 'low, moderate or high' },
      { t: 'Notify', s: 'socket update + push' },
    ],
    facts: [
      ['24', 'input signals'],
      ['202', 'API route handlers'],
      ['23', 'app screens, 3 roles'],
      ['89.2%', 'held-out, public Kaggle data'],
    ],
    challenges: [
      'Coordinating three distinct user roles across 23 mobile screens and 202 Express route handlers while keeping live notifications responsive.',
      'Being transparent about model validity: around half of the 24 signals are derived or simulated from public Kaggle columns, so the 89.2% held-out metric demonstrates system design rather than clinical validation.',
    ],
    notes: [
      'About half of the 24 input features are derived or simulated from other columns, so this demonstrates the system design. It has not been validated on real students.',
      'Built with Lalitya Dodla.',
    ],
    links: [['GitHub', 'https://github.com/Krish00711/E.D.G.E---Native']],
  },
  {
    slug: 'the-covers',
    index: '04',
    name: 'The Covers',
    category: 'Data / ML Platform',
    tag: 'DATA · ML PLATFORM',
    year: '2026',
    role: 'Creator & Full-Stack / ML Engineer',
    color: '#7eb896',
    featured: true,
    line: 'A Test cricket platform: match history, predictions from a separate ML service, and an AI analyst grounded in the database.',
    overview:
      'The Covers combines historical Test cricket archives seeded from Cricsheet match files with a multi-model Flask prediction service and a Groq-powered AI analyst grounded directly in MongoDB records.',
    problem:
      'Cricket stats are scattered across static scorecards, making it difficult to move seamlessly between historical match exploration, player similarity lookups, predictive modeling, and natural-language analysis.',
    whyItMatters:
      'Combining deterministic database queries with trained ML services and context-grounded LLM analysis gives fans and analysts an interactive Test cricket workbench.',
    implementation:
      'Cricsheet match files seed 9 MongoDB models served via a rate-limited, JWT-protected Express API to 14 React client pages. A separate Flask service exposes 2 trained models and 2 algorithmic models for match outcome, score estimation, player similarity across 1,025 players, and XI selection, while a Groq LLM answers analyst questions with database context.',
    stack: ['React', 'Express', 'MongoDB', 'Flask', 'XGBoost', 'Groq'],
    pipeline: [
      { t: 'Seed', s: 'Cricsheet match files' },
      { t: 'Store', s: 'MongoDB, 9 models' },
      { t: 'API', s: 'Express, JWT, rate limit' },
      { t: 'Predict', s: 'Flask: match, score, similarity, XI' },
      { t: 'Analyst', s: 'LLM with database context' },
    ],
    facts: [
      ['73.8%', 'match model, hold-out'],
      ['1,025', 'players in similarity'],
      ['2 + 2', 'trained + algorithmic models'],
      ['14', 'client pages'],
    ],
    challenges: [
      'Running the ML service independently from the Node/Express API while keeping predictions and database-grounded LLM answers aligned.',
      'Reporting model limitations openly: the score model explains little variance (R² 0.13), so its output is presented strictly as a rough estimate rather than a reliable forecast.',
    ],
    notes: [
      'The score model explains little variance (R\u00b2 0.13), so its output is a rough estimate.',
      'The frontend is live; the API and ML service run on free hosting and may be asleep.',
    ],
    links: [
      ['Live Demo', 'https://the-covers.vercel.app/'],
      ['GitHub', 'https://github.com/Krish00711/The-Covers'],
    ],
  },
  {
    slug: 'gestalt',
    index: '05',
    name: 'GestALT',
    category: 'EdTech / Frontend',
    tag: 'EDTECH · UI / UX',
    year: '2026',
    role: 'Creator & Frontend Engineer',
    color: '#b895d6',
    featured: false,
    line: 'Learn UI/UX by fixing flawed interfaces. A deterministic engine scores what you changed, so feedback is a calculation.',
    overview:
      'GestALT is a browser-only interactive UI/UX learning environment spanning 27 React routes and 20 original vanilla JS games. Learners edit intentionally flawed interfaces and receive immediate, deterministic scoring based on measurable design rules.',
    problem:
      'Most design learning resources rely on passive reading or subjective feedback, making it hard for developers to build practical intuition for contrast, tap-target sizing, and visual hierarchy.',
    whyItMatters:
      'Turning interface critique into a deterministic calculation gives learners repeatable, zero-latency feedback without needing a backend or AI API.',
    implementation:
      'Everything executes client-side in React, TypeScript, and Vite with progress saved in localStorage. A rule-based engine inspects contrast, target size, and hierarchy to compute a 0–100 perception score with specific issues. If a learner goes idle for 10 seconds, a rule-based mentor steps in with guidance.',
    stack: ['React', 'TypeScript', 'Vite'],
    pipeline: [
      { t: 'Flawed UI', s: 'a broken interface' },
      { t: 'Edit', s: 'learner changes it' },
      { t: 'Engine', s: 'contrast, target size, hierarchy' },
      { t: 'Score', s: '0 to 100 with issues' },
      { t: 'Mentor', s: 'rule-based, after 10 s idle' },
    ],
    facts: [
      ['27', 'routes'],
      ['0–100', 'perception score'],
      ['10 s', 'idle before mentor cue'],
      ['20', 'original vanilla JS games'],
    ],
    challenges: [
      'Encoding visual design fundamentals like contrast, target sizing, and hierarchy into transparent, deterministic scoring rules.',
      'Shipping a rich 27-route interactive curriculum entirely in the browser with zero backend dependency.',
    ],
    notes: ['No backend: it runs entirely in the browser, with progress in localStorage.'],
    links: [['GitHub', 'https://github.com/Krish00711/GestALT']],
  },
  {
    slug: 'domelink',
    index: '06',
    name: 'DomeLink',
    category: 'Product / Leadership',
    tag: 'VENTURE · PRODUCT',
    year: '2026',
    role: 'Chief Technology Officer (CTO)',
    color: '#e6b86a',
    featured: true,
    line: 'A marketplace connecting homeowners with architects. I served as CTO; the team placed 2nd at the Quantumard National Hackathon 2026.',
    overview:
      'DomeLink is a two-sided marketplace designed to help homeowners discover and collaborate with architects. As CTO, I led the technical direction for a full-stack React, TypeScript, Express, MongoDB, and React Three Fiber build that earned second place at the Quantumard National Hackathon 2026.',
    problem:
      'Homeowners and architects lack a focused marketplace tailored to residential design discovery and technical collaboration.',
    whyItMatters:
      'Leading architecture and execution under national hackathon pressure demonstrated rapid product delivery, cross-team alignment, and full-stack technical leadership.',
    implementation:
      'A TypeScript React client incorporates React Three Fiber alongside an Express API and MongoDB database. Source repositories live under the DomeLink GitHub organization.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'React Three Fiber'],
    pipeline: [
      { t: 'Client', s: 'React + React Three Fiber' },
      { t: 'API', s: 'Express' },
      { t: 'Data', s: 'MongoDB' },
    ],
    facts: [
      ['2nd', 'Quantumard National Hackathon 2026'],
      ['CTO', 'leadership role'],
    ],
    challenges: [
      'Aligning product scope, frontend 3D capabilities, and backend persistence under tight national hackathon timelines.',
    ],
    notes: ['The code lives in the DomeLink organisation on GitHub.'],
    links: [['GitHub Org', 'https://github.com/DomeLink-hub']],
  },
  {
    slug: 'viscova',
    index: '07',
    name: 'Viscova',
    category: 'Security / Venture',
    tag: 'VENTURE · SECURITY',
    year: 'Ongoing',
    role: 'Co-founder',
    color: '#cf7e96',
    featured: false,
    line: 'An AI-native application security startup I co-founded.',
    overview:
      'Viscova Technologies is an AI-native application security startup I co-founded. Active product engineering takes place in private repositories under the ViscovaAI GitHub organization.',
    problem: null,
    whyItMatters: null,
    implementation: null,
    stack: ['TypeScript'],
    pipeline: [],
    facts: [['Co-founder', 'my role']],
    challenges: [],
    notes: ['The code is in private repositories.'],
    links: [['GitHub Org', 'https://github.com/ViscovaAI']],
  },
]

export const SKILLS = [
  {
    id: 'ai',
    name: 'AI, RAG & Agents',
    summary: 'Retrieval pipelines, hybrid ranking, selective agent memory, and applied ML services.',
    items: ['RAG', 'Mistral', 'ChromaDB', 'BM25', 'XGBoost', 'ML', 'Deep Learning', 'NLP'],
    projects: ['verity', 'memage', 'edge', 'the-covers'],
  },
  {
    id: 'be',
    name: 'Backend & Data',
    summary: 'Typed and Python API layers, JWT auth, role-based access, document and vector stores.',
    items: ['Python', 'FastAPI', 'Flask', 'Express', 'Supabase', 'MongoDB', 'SQL'],
    projects: ['verity', 'edge', 'the-covers', 'domelink'],
  },
  {
    id: 'fe',
    name: 'Web & Mobile',
    summary: 'Responsive client applications across browser and mobile with clean component design.',
    items: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'React Native', 'Expo', 'Vite'],
    projects: ['edge', 'the-covers', 'gestalt', 'domelink'],
  },
  {
    id: 'pr',
    name: 'Product & Leadership',
    summary: 'Taking open-ended ideas from system direction to shipped hackathon and startup builds.',
    items: ['System Direction', 'Technical Leadership', 'Rapid Prototyping'],
    projects: ['domelink', 'viscova'],
  },
]

export const EXPERIENCE = [
  {
    when: 'Summer 2026',
    title: 'AI/ML Intern',
    org: 'Quantumard',
    body: 'Built Verity, a multi-tenant AI customer support and ticketing platform using hybrid RAG (ChromaDB dense vectors + BM25 + reciprocal rank fusion, k = 60), FastAPI, Mistral, and Supabase.',
    highlights: [
      'Enforced tenant isolation across the vector query, post-retrieval filtering, and BM25 subset.',
      'Designed a binary escalation gate returning either cited answers or creating human tickets.',
    ],
    projectSlug: 'verity',
  },
  {
    when: '2026',
    title: 'Chief Technology Officer (CTO)',
    org: 'DomeLink',
    body: 'Led technical direction for a homeowner and architect marketplace built with React, TypeScript, Express, MongoDB, and React Three Fiber. The team placed 2nd at the Quantumard National Hackathon 2026.',
    highlights: [
      '2nd Place — Quantumard National Hackathon 2026.',
      'Coordinated full-stack product delivery under national hackathon constraints.',
    ],
    projectSlug: 'domelink',
  },
  {
    when: 'Ongoing',
    title: 'Co-founder',
    org: 'Viscova Technologies',
    body: 'Co-founding an AI-native application security startup with active development in private repositories under ViscovaAI.',
    highlights: [],
    projectSlug: 'viscova',
  },
  {
    when: '2024–2028',
    title: 'B.Tech Computer Science & Engineering',
    org: 'VIT Chennai',
    body: 'Pursuing core computer science engineering with a CGPA of 9.39 / 10, building systems across AI/ML, backend engineering, mobile apps, and frontend tooling.',
    highlights: ['CGPA: 9.39 / 10'],
    projectSlug: null,
  },
]

export const ACHIEVEMENTS = [
  {
    year: '2026',
    title: '2nd Place — Quantumard National Hackathon',
    context: 'Team DomeLink',
    detail: 'Placed second nationally with DomeLink, an architect–homeowner marketplace where I served as CTO.',
  },
  {
    year: '2024–2028',
    title: '9.39 / 10 CGPA',
    context: 'VIT Chennai · B.Tech CSE',
    detail: 'Sustained strong academic standing across computer science engineering coursework.',
  },
]

export const INTERESTS = [
  {
    index: '01',
    title: 'Software Engineering',
    note: 'End-to-end systems, clean contracts, testable architecture, and shipping code that stays maintainable.',
  },
  {
    index: '02',
    title: 'AI / ML',
    note: 'Applied models, honest evaluation metrics, ensemble scoring, and integrating inference cleanly into products.',
  },
  {
    index: '03',
    title: 'Intelligent Systems',
    note: 'Hybrid retrieval-augmented generation, selective agent memory lifecycles, and grounded escalation.',
  },
  {
    index: '04',
    title: 'Backend Architecture',
    note: 'FastAPI, Flask, and Express services, tenant isolation, vector and document storage, and real-time APIs.',
  },
  {
    index: '05',
    title: 'Emerging Technologies',
    note: 'AI-native application security, multi-provider LLM orchestration, and interactive web engineering.',
  },
]

// Easy to update as learning focus evolves.
export const EXPLORING = {
  heading: 'Currently exploring',
  intro: 'Active areas of study, experimentation, and engineering curiosity outside shipped projects.',
  items: [
    {
      topic: 'Hybrid Retrieval & Reranking',
      detail: 'Combining dense embeddings with lexical BM25 and evaluating cross-encoder rerankers for precision.',
    },
    {
      topic: 'Long-Term Agent Memory',
      detail: 'Studying contradiction detection, tiered memory promotion, and reproducible offline benchmarks.',
    },
    {
      topic: 'AI-Native Application Security',
      detail: 'Building practical threat awareness and tooling alongside co-founding Viscova.',
    },
    {
      topic: 'System Design at Scale',
      detail: 'Deepening fundamentals in distributed services, reliability, and clear API boundaries.',
    },
  ],
}
