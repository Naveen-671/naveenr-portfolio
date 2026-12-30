import vibeAiImg from '@/assets/vibe_ai_codegen.webp';
import vibePromptHomeImg from '@/assets/vibe_prompt_home.webp';
import financialAiImg from '@/assets/financial_ai_preview.webp';
import financialAiFeaturesImg from '@/assets/financial_ai_features.webp';
import financialAiResultsImg from '@/assets/financial_ai_results.webp';
import vlmCompareImg from '@/assets/vlm_compare.webp';

export const PROFILE = {
  name: 'Naveen R',
  role: 'AI Automation & Full-Stack Engineer',
  currentOrg: 'ScalePods',
  location: 'Bangalore, Karnataka',
  availability: 'AI Automation Engineer @ ScalePods · Open to select collaborations & engineering roles',
  email: 'naveenr.aidev@gmail.com',
  githubHandle: 'Naveen-671',
  githubUrl: 'https://github.com/Naveen-671',
  linkedinUrl: 'https://www.linkedin.com/in/naveen-r-dev/',
  huggingfaceUrl: 'https://huggingface.co/Naveen671',
  leetcodeUrl: 'https://leetcode.com/u/TPzIqmrcK5/',
  gfgUrl: 'https://www.geeksforgeeks.org/user/naveenr09bgm/',
  portfolioUrl: 'https://naveenr-portfolio-nine.vercel.app',
  summary:
    'Full-stack AI engineer at ScalePods building sales outreach automation, streaming copilots with human-in-the-loop approvals, and layout-aware document processing backends in Python, TypeScript, FastAPI, and Next.js.',
} as const;

export const LEDGER_METRICS = [
  { value: '+65%', label: 'Checkbox & signature recall', context: 'QLoRA VLM fine-tuning @ CryptoTech Labs' },
  { value: '500+', label: 'Leads handled / week', context: 'n8n + Apify + WhatsApp @ ScalePods' },
  { value: '3', label: 'Live deployed apps', context: 'Web Builder, RepoLens, FinSight AI' },
] as const;

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  scope: string;
  bullets: string[];
  stack: string[];
  logo: string;
  logoBg: string;
  current?: boolean;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'scalepods-eng',
    role: 'AI Automation Engineer',
    company: 'ScalePods',
    type: 'Remote · Full-Time',
    period: 'Jun 2026 – Present',
    current: true,
    logo: '/scalepods_logo.jpg',
    logoBg: '#090f24',
    scope: 'Multi-channel sales outreach platform, streaming AI copilot, and containerized email/WhatsApp automation.',
    bullets: [
      'Co-develop a multi-channel sales outreach platform (in development) with Next.js, TypeScript, Supabase (PostgreSQL), and Gmail/SMTP APIs.',
      'Build an embedded AI copilot featuring streaming tool-call timelines and human-in-the-loop approval cards before outbound actions fire.',
      'Deploy custom automation and outreach workflows spanning email and WhatsApp using n8n and Docker.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'n8n', 'Docker', 'Gmail/SMTP API'],
  },
  {
    id: 'cryptotech',
    role: 'AI Developer Intern',
    company: 'CryptoTech Laboratories Pvt. Ltd.',
    type: 'Internship',
    period: 'Feb 2026 – May 2026',
    logo: '/cryptotech_logo.jpg',
    logoBg: '#000000',
    scope: 'Document-understanding ML pipeline, vectorless RAG retrieval backend, and guarded multi-agent workflows for a digital signature product.',
    bullets: [
      'Fine-tuned multimodal vision-language models (QLoRA) with layout-aware document analysis, lifting checkbox and signature field recall by 65%.',
      'Architected a vectorless RAG backend with FastAPI, LangChain, PyMuPDF, and Docling that preserves document structure and visual hierarchy.',
      'Engineered multi-agent workflows using CrewAI, Qdrant, Pydantic validation, and MCP access controls to curb hallucinations and restrict tool permissions.',
    ],
    stack: ['QLoRA', 'VLMs', 'FastAPI', 'LangChain', 'PyMuPDF', 'Docling', 'CrewAI', 'Qdrant', 'Pydantic', 'MCP'],
  },
  {
    id: 'scalepods-intern',
    role: 'AI Automation Intern',
    company: 'ScalePods',
    type: 'Internship',
    period: 'Oct 2025 – Jan 2026',
    logo: '/scalepods_logo.jpg',
    logoBg: '#090f24',
    scope: 'High-volume WhatsApp outreach, lead scraping, and conversational scheduling automation.',
    bullets: [
      'Architected WhatsApp outreach and lead automation pipelines using n8n, Apify, webhooks, and Google Maps data sources, managing 500+ leads per week.',
      'Built conversational agent flows handling qualification, meeting scheduling, calendar synchronization, and CRM status updates.',
    ],
    stack: ['n8n', 'Apify', 'Webhooks', 'WhatsApp API', 'AI Agents'],
  },
  {
    id: 'infosys',
    role: 'AI Intern',
    company: 'Infosys Springboard',
    type: 'Internship · Concurrent',
    period: 'Oct 2025 – Dec 2025',
    logo: '/infosys_logo.png',
    logoBg: '#ffffff',
    scope: 'End-to-end financial document intelligence platform for entity extraction, sentiment scoring, and report Q&A.',
    bullets: [
      'Built a document intelligence pipeline extracting entities, sentence-level sentiment, and structured insights from long financial reports.',
      'Implemented RAG search and NLP workflows with Python, FastAPI, LangChain, and transformer models exposed via REST APIs and a responsive UI.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Transformers', 'REST APIs', 'React'],
  },
];

export type ArchitectureDiagramId =
  | 'vectorless-rag'
  | 'ai-web-builder'
  | 'form-field-detection'
  | 'video-factory'
  | 'closira-agent'
  | 'financial-insight'
  | 'repolens';

export interface ProjectScreenshot {
  label: string;
  src: string;
  alt: string;
  liveUrl?: string;
  fit?: 'cover' | 'contain';
}

export interface ComparisonTable {
  caption: string;
  headers: [string, string, string];
  rows: Array<[string, string, string]>;
}

export interface CaseStudy {
  id: string;
  index: string;
  category: string;
  title: string;
  outcome: string;
  stack: string[];
  githubUrl?: string;
  liveLinks?: { label: string; url: string }[];
  diagramId?: ArchitectureDiagramId;
  diagramCaption?: string;
  screenshots?: ProjectScreenshot[];
  problem: string;
  constraints: string;
  tradeoff: string;
  failureModes: string;
  metricBadge: string;
  invariants?: string[];
  comparison?: ComparisonTable;
}

export const FLAGSHIP_PROJECTS: CaseStudy[] = [
  {
    id: 'ai-web-builder',
    index: '01',
    category: 'Real-Time Apps & Codegen',
    title: 'AI-Powered Collaborative Web Builder',
    outcome:
      'Multi-user Liveblocks + Fabric.js design canvas paired with an AI agent codegen platform running live Next.js previews inside browser/E2B sandboxes.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'tRPC 11', 'Prisma 6', 'Clerk', 'UploadThing', 'Liveblocks', 'WebContainers', 'E2B', 'Inngest'],
    githubUrl: 'https://github.com/Naveen-671/AI-Web-Builder',
    liveLinks: [
      { label: 'AI Codegen App', url: 'https://vibe-seven-chi.vercel.app' },
      { label: 'Canvas Designer', url: 'https://webdesigner-pi.vercel.app' },
    ],
    diagramId: 'ai-web-builder',
    diagramCaption: 'tRPC → Inngest (code-agent/run) → E2B / WebContainers executing persisted Project → Message → Fragment snapshots.',
    screenshots: [
      {
        label: 'Live Codegen Sandbox',
        src: vibeAiImg,
        alt: 'Vibe AI code generation workspace showing prompt chat and live StayFinder sandbox preview',
        liveUrl: 'https://vibe-seven-chi.vercel.app',
      },
      {
        label: 'Prompt Workspace',
        src: vibePromptHomeImg,
        alt: 'Vibe prompt workspace configured to generate an admin dashboard across multiple AI models',
        liveUrl: 'https://vibe-seven-chi.vercel.app',
      },
    ],
    problem:
      'Turning visual layout edits into runnable Next.js code normally requires local installs, manual scaffolding, and copy-paste loops across design and dev tools.',
    constraints:
      'Zero local setup for live previews, real-time multi-cursor sync, isolated untrusted code execution, and rate-limited multi-provider LLM routing (GPT, Gemini, DeepSeek, Qwen, Llama).',
    tradeoff:
      'E2B cloud sandboxes and WebContainers isolate execution safely and eliminate local setup, but introduce cold-start latency and credit-tier enforcement (15 free / 700 pro credits per week).',
    failureModes:
      'Generated fragments can fail builds or exhaust context; fragments are persisted with metadata and conversation history in Prisma so users roll back cleanly to prior working snapshots.',
    metricBadge: '2 Live Demos · Published in IJRASET',
  },
  {
    id: 'vectorless-rag',
    index: '02',
    category: 'Retrieval & Document Reasoning',
    title: 'Hierarchical Vectorless RAG Agent',
    outcome:
      'Replaces embedding chunk search with PageIndex hierarchical JSON tree navigation for traceable, section-level PDF Q&A with zero standing vector database.',
    stack: ['Python', 'FastAPI', 'LangChain', 'PageIndex', 'PyMuPDF', 'Docling', 'Groq Cloud', 'React'],
    githubUrl: 'https://github.com/Naveen-671/Vectorless-RAG-Agent',
    liveLinks: [],
    diagramId: 'vectorless-rag',
    diagramCaption: 'Structure-preserving ingestion into a lightweight JSON tree navigated by LLM reasoning and tool calls.',
    problem:
      'Arbitrary token chunking breaks tables, headers, and cross-references in SEC filings and contracts—cosine similarity often misses exact legal or financial clauses.',
    constraints:
      'Must preserve section hierarchy, cite exact page/line ranges, run hybrid client + server tool calls, and eliminate standing vector database costs.',
    tradeoff:
      'LLM-guided tree traversal removes embedding compute and Qdrant/Pinecone hosting, but adds sequential reasoning turns on deeply nested documents versus single-shot ANN lookup.',
    failureModes:
      'Deeply malformed or image-only PDFs degrade Markdown heading extraction; mitigated via Docling fallback parsing and explicit page-range verification before synthesis.',
    metricBadge: 'Zero vector DB hosting · Traceable page citations',
    comparison: {
      caption: 'Architectural comparison documented in Vectorless-RAG-Agent',
      headers: ['Dimension', 'Traditional Vector RAG', 'PageIndex Vectorless RAG'],
      rows: [
        ['Index Structure', 'Fixed token chunks + dense embeddings', 'Hierarchical JSON tree (Table of Contents)'],
        ['Retrieval Logic', 'Cosine KNN distance similarity', 'LLM-guided section tree navigation'],
        ['Explainability', 'Opaque chunk IDs & similarity scores', 'Traceable section titles, depth & page ranges'],
        ['Infrastructure', 'Hosted vector DB + embedding compute', 'Lightweight JSON index on disk (no vector DB)'],
      ],
    },
  },
  {
    id: 'form-field-vlm-prototype',
    index: '03',
    category: 'Personal Project · VLM Fine-tuning',
    title: 'Form Field Detection VLM (laptop prototype)',
    outcome:
      'Fine-tuned Qwen3-VL-2B with 4-bit QLoRA using Unsloth on about 5K document images on a 6GB VRAM laptop GPU across three rounds (language-only, then vision + language).',
    stack: ['Qwen3-VL-2B', '4-bit QLoRA', 'Unsloth'],
    screenshots: [
      {
        label: 'Round 2 vs Round 3 Comparison (Sample Page)',
        src: vlmCompareImg,
        alt: 'Three-panel comparison on sample Image #7 (16 ground-truth fields): Round 2 language-only predicted 17 fields (F1 0.36, precision 0.35, recall 0.38) including checkboxes; Round 3 vision plus language predicted 13 fields (F1 0.76, precision 0.85, recall 0.69) with cleaner text and signature boxes but missed both checkboxes; right panel shows 16 ground-truth fields.',
        fit: 'contain',
      },
    ],
    problem:
      'Detecting fillable text, signature, and checkbox fields on static form pages using a small model that can run and fine-tune locally.',
    constraints:
      'Personal project trained on a laptop GPU with 6GB VRAM on about 5K document images using 4-bit QLoRA via Unsloth in three rounds.',
    tradeoff:
      'Moving from language-only fine-tuning (Round 2) to vision + language fine-tuning (Round 3) improved precision and F1 on the shown sample page, trading off small-object recall.',
    failureModes:
      'Known limitation: Round 3 missed both checkboxes on that sample page. Reported F1 (0.36 to 0.76) is a single-sample result, not a full benchmark.',
    metricBadge: 'Single-sample result: F1 0.36 (Round 2) to 0.76 (Round 3)',
  },
  {
    id: 'financial-insight',
    index: '04',
    category: 'NLP & Financial Analytics',
    title: 'Financial Insight AI',
    outcome:
      'Multi-model document analysis app combining spaCy NER, FinBERT sentence sentiment, risk-tiered clause extraction, and grounded RAG Q&A.',
    stack: ['Python', 'FastAPI', 'PyTorch', 'FinBERT', 'spaCy', 'LangChain', 'Groq', 'Pinecone', 'React'],
    githubUrl: 'https://github.com/Naveen-671/Financial-Insight-AI',
    liveLinks: [{ label: 'Live Demo', url: 'https://financial-insight-ai-three.vercel.app/' }],
    diagramId: 'financial-insight',
    diagramCaption: 'Parallel extraction pipeline (spaCy NER + FinBERT + LLM clauses) feeding grounded RAG chat.',
    screenshots: [
      {
        label: 'Analysis Results',
        src: financialAiResultsImg,
        alt: 'FinSight AI comprehensive analysis dashboard showing 2.4s duration, 53 entities, 94% confidence, entity pie chart, and sentiment bar chart',
        liveUrl: 'https://financial-insight-ai-three.vercel.app/',
      },
      {
        label: 'Feature Selection',
        src: financialAiFeaturesImg,
        alt: 'FinSight AI document analysis wizard allowing selection of NER (custom vs standard en_core_web_sm), sentiment analysis, and custom clause extraction',
        liveUrl: 'https://financial-insight-ai-three.vercel.app/',
      },
      {
        label: 'Dark Mode NER',
        src: financialAiImg,
        alt: 'FinSight AI dark theme interface displaying extracted organization and location entities highlighted inline',
        liveUrl: 'https://financial-insight-ai-three.vercel.app/',
      },
    ],
    problem:
      'Analysts reviewing long financial and legal PDFs manually skim for entities, risk-bearing clauses, and shifting tone across dense boilerplate.',
    constraints:
      'Combine lightweight deterministic NLP (spaCy/FinBERT) with fast LLM synthesis while remaining usable even without a hosted Pinecone key.',
    tradeoff:
      'Specialized FinBERT + spaCy handle entity/sentiment extraction deterministically with lower hallucination risk, while Pinecone includes an automatic in-memory fallback for zero-config local runs (non-persistent).',
    failureModes:
      'In-memory fallback resets embeddings on server restart; mixed legal tables require clean PyPDF/python-docx text normalization prior to sentence-level sentiment scoring.',
    metricBadge: 'Live on Vercel · FinBERT + Groq + fallback store',
  },
  {
    id: 'repolens',
    index: '05',
    category: 'Developer Tooling & Static Analysis',
    title: 'RepoLens: AST Architecture Visualizer',
    outcome:
      'Turns any GitHub repository into an interactive dependency graph using ts-morph AST parsing, simple-git, Express, React Flow, and a bundled CLI binary.',
    stack: ['TypeScript', 'ts-morph', 'simple-git', 'fast-glob', 'Express', 'React 18', 'React Flow', 'Vitest'],
    githubUrl: 'https://github.com/Naveen-671/RepoLens',
    liveLinks: [{ label: 'Live Demo', url: 'https://repo-lens-eta.vercel.app' }],
    diagramId: 'repolens',
    diagramCaption: 'Deterministic static AST extraction feeding interactive React Flow graph exploration and CLI output.',
    problem:
      'Reading unfamiliar repositories manually is slow, and dumping entire codebases into an LLM context window blows up tokens while missing structural import relationships.',
    constraints:
      'Must parse real TypeScript/JS modules deterministically, expose both a web UI and a runnable `repolens` CLI binary, and keep API responses compressed and fast.',
    tradeoff:
      'Static AST analysis via `ts-morph` produces exact import/symbol graphs without LLM hallucination, though dynamic runtime imports and non-TS ecosystems require separate analyzers.',
    failureModes:
      'Large monorepos can slow AST project initialization; bounded via `fast-glob` filtering, Express `compression`, and Vitest test coverage on server/graph transforms.',
    metricBadge: 'Live on Vercel · CLI binary + AST graph',
  },
];

export interface RepoIndexItem {
  name: string;
  category: 'AI / Agents' | 'RAG / ML' | 'Full-Stack' | 'Automation';
  stack: string;
  summary: string;
  githubUrl: string;
  liveUrl?: string;
}

export const REPO_INDEX: RepoIndexItem[] = [
  {
    name: 'AI-video-gen-automation',
    category: 'Automation',
    stack: 'Python · FastAPI · SQLite WAL · FFmpeg · Next.js',
    summary: 'Self-hosted 9:16 video pipeline with SHA-256 approval binding, single-GPU worker leasing, RAM/disk guardrails, and outbox publishing.',
    githubUrl: 'https://github.com/Naveen-671/AI-video-gen-automation',
  },
  {
    name: 'form_field_detection',
    category: 'RAG / ML',
    stack: 'Python · FastAPI · YOLO11 · PaddleOCR · Qwen3.5 · PyMuPDF',
    summary: 'Local-first hybrid PDF field detector combining FFDNet-L, PaddleOCR, VLM validation via NVIDIA NIM, and backend coordinate masking.',
    githubUrl: 'https://github.com/Naveen-671/form_field_detection',
  },
  {
    name: 'Closira-Agent',
    category: 'AI / Agents',
    stack: 'Python · LangGraph · Groq (Llama 3.3 70B) · Pydantic',
    summary: 'Stateful support workflow (Router → FAQ / Qualification / Escalation / Summary) with MemorySaver checkpointing and SOP gap logs.',
    githubUrl: 'https://github.com/Naveen-671/Closira-Agent',
  },
  {
    name: 'Chat-With-Web',
    category: 'RAG / ML',
    stack: 'Python · FastAPI · LangChain · Pinecone',
    summary: 'Web-content ingestion and semantic retrieval chatbot with context-grounded answers.',
    githubUrl: 'https://github.com/Naveen-671/Chat-With-Web',
  },
  {
    name: 'AI-Pronunciation-master',
    category: 'AI / Agents',
    stack: 'TypeScript · Web App',
    summary: 'Interactive pronunciation coaching and speech feedback web application.',
    githubUrl: 'https://github.com/Naveen-671/AI-Pronunciation-master',
  },
  {
    name: 'figma',
    category: 'Full-Stack',
    stack: 'TypeScript · Liveblocks · Fabric.js',
    summary: 'Standalone real-time collaborative canvas editor deployed separately as Web Designer.',
    githubUrl: 'https://github.com/Naveen-671/figma',
    liveUrl: 'https://webdesigner-pi.vercel.app',
  },
];

export const SKILL_MATRIX = [
  {
    domain: 'AI / Agents / Retrieval',
    tools: ['Claude', 'Anthropic', 'LangChain', 'LangGraph', 'CrewAI', 'MCP', 'Pydantic', 'Hugging Face', 'QLoRA / VLMs', 'RAG'],
    note: 'Tool validation, structured outputs, and layout-aware document reasoning.',
  },
  {
    domain: 'Languages',
    tools: ['Python', 'TypeScript', 'Java', 'SQL', 'C'],
    note: 'Daily split between Python backends/ML and strict TypeScript full-stack.',
  },
  {
    domain: 'Backend & APIs',
    tools: ['FastAPI', 'Node.js', 'Express', 'tRPC', 'Webhooks', 'REST / SSE'],
    note: 'Streaming tool-call timelines, OpenAPI specs, and webhook orchestration.',
  },
  {
    domain: 'Frontend & Real-Time',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Fabric.js', 'Liveblocks', 'React Flow', 'WebContainers'],
    note: 'Canvas collaboration, human-in-the-loop approval UIs, sandboxed previews.',
  },
  {
    domain: 'Data & Vector Stores',
    tools: ['PostgreSQL', 'Supabase', 'SQLite', 'MongoDB', 'Prisma', 'Qdrant', 'Pinecone'],
    note: 'Atomic job leasing, outbox schemas, and hybrid retrieval with fallbacks.',
  },
  {
    domain: 'Infra & Automation',
    tools: ['Docker', 'n8n', 'Git', 'Postman', 'Vercel', 'FFmpeg', 'Apify', 'E2B'],
    note: 'Self-hosted worker daemons, containerized workflows, scheduled pipelines.',
  },
] as const;

export interface CertificationItem {
  name: string;
  issuer: string;
  detail: string;
  year?: string;
  verifyUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Claude Certified Architect – Foundations',
    issuer: 'Anthropic',
    year: 'Aug 2026',
    detail: 'System architecture, prompt/tool design, and safe agentic application patterns.',
    verifyUrl: 'https://www.credly.com/badges/edca82e2-3a8f-466e-b77e-b78e7e590e5a',
  },
  {
    name: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    detail: 'Multi-tool workflows, context scoping, and scalable agent-to-tool communication.',
    verifyUrl: 'https://verify.skilljar.com/c/49x3hzjz4cme',
  },
  {
    name: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    detail: 'Core MCP primitives connecting models with external data sources and tools.',
    verifyUrl: 'https://verify.skilljar.com/c/xefbumz6549x',
  },
  {
    name: 'Fine-tuning & RL for LLMs: Intro to Post-training',
    issuer: 'DeepLearning.AI',
    detail: 'Post-training workflows, supervised fine-tuning, and RL alignment fundamentals.',
    verifyUrl: 'https://www.deeplearning.ai/certificates/229a62f8-bfd4-48d1-a3b4-a095bef909c1',
  },
  {
    name: 'Pydantic for LLM Workflows',
    issuer: 'DeepLearning.AI',
    detail: 'Schema validation, structured parsing, and reliable tool-call contracts.',
    verifyUrl: 'https://www.deeplearning.ai/accomplishments/c992d2b3-f46d-4f5e-b9ec-133343ebf0b8',
  },
  {
    name: 'OCI 2025 AI Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    detail: 'Cloud ML fundamentals and generative AI services on Oracle Cloud Infrastructure.',
    verifyUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=A18A7480D290ED804583BB2B45ABB04976B78C0A94C2C52E9E3139BF421ABFD1',
  },
  {
    name: 'AI Agents Fundamentals',
    issuer: 'Hugging Face',
    year: '2025',
    detail: 'Tool calling, RAG agents, and multi-agent orchestration patterns.',
    verifyUrl: 'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/Naveen671/2025-08-05.png',
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    detail: 'NLP, computer vision, ML pipelines, and applied AI ethics.',
    verifyUrl: 'https://www.credly.com/badges/868a2af0-eef7-4cd3-86bf-d5d656da8674/linked_in_profile',
  },
  {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google / Coursera',
    detail: '8-course program (180+ hrs) covering SQL, R, visualization, and analysis.',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/6D4TE6RJBM5U',
  },
  {
    name: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google / Coursera',
    detail: 'Security frameworks, network defense, threat modeling, and incident response.',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/JQ76TVT278HN',
  },
  {
    name: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp',
    detail: 'Core C#, OOP fundamentals, and .NET essentials.',
    verifyUrl: 'https://www.freecodecamp.org/certification/NaveenR/foundational-c-sharp-with-microsoft',
  },
  {
    name: 'HTML Essential Training',
    issuer: 'LinkedIn Learning',
    detail: 'Semantic HTML5, accessibility fundamentals, and web standards.',
    verifyUrl: 'https://www.linkedin.com/learning/certificates/ce64aaa28d866a20c05e23eb0b393d6bd262af428a77d26c986f9cbb5d763b79',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering in Information Science and Engineering',
  school: 'Bahubali College of Engineering',
  university: 'VTU Belagavi',
  graduation: 'May 2026',
  cgpa: '9.22 / 10.0',
  location: 'Karnataka, India',
} as const;

export const PUBLICATION = {
  title: 'Collaborative Web Designing Platform Using Liveblocks',
  journal: 'IJRASET Vol. 13, Issue XII · Dec 2025 (International Journal for Research in Applied Science & Engineering Technology)',
  summary:
    'Documents the real-time presence architecture, Fabric.js canvas synchronization, WebContainers browser runtime, and LLM-assisted code generation behind the AI Web Builder project.',
  url: 'https://www.ijraset.com/best-journal/collaborative-web-designing-platform-using-liveblocks',
} as const;
