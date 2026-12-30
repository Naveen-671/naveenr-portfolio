import vibeAiImg from '@/assets/vibe_ai_codegen.png';
import vibePromptHomeImg from '@/assets/vibe_prompt_home.png';
import financialAiImg from '@/assets/financial_ai_preview.png';
import financialAiFeaturesImg from '@/assets/financial_ai_features.png';
import financialAiResultsImg from '@/assets/financial_ai_results.png';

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
  cloneSnippet: 'git clone https://github.com/Naveen-671/Vectorless-RAG-Agent.git',
  summary:
    'I engineer AI automation pipelines, document reasoning systems, and full-stack web tools—from layout-aware VLM fine-tuning and vectorless RAG backends to streaming copilot UIs with human-in-the-loop approvals.',
} as const;

export const LEDGER_METRICS = [
  { value: '+65%', label: 'Checkbox & signature recall', context: 'QLoRA VLM fine-tuning @ CryptoTech Labs' },
  { value: '500+', label: 'Leads processed / week', context: 'n8n + Apify + WhatsApp outreach @ ScalePods' },
  { value: '9.22', label: 'B.E. CGPA / 10.0', context: 'VTU Belagavi · Graduated May 2026' },
  { value: '30', label: 'Public GitHub repos', context: 'AI agents, RAG, document ML & Next.js apps' },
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
  githubUrl: string;
  liveLinks: { label: string; url: string }[];
  diagramId: ArchitectureDiagramId;
  diagramCaption: string;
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
    id: 'ai-shorts-factory',
    index: '01',
    category: 'Systems & Deterministic AI',
    title: 'AI Shorts & Reels Factory',
    outcome:
      'Self-hosted 9:16 video production pipeline with SHA-256 approval binding, SQLite WAL atomic job leasing, and fail-closed publishing.',
    stack: ['Python', 'FastAPI', 'SQLite WAL', 'FFmpeg', 'ffprobe', 'Next.js Static Export', 'SSE'],
    githubUrl: 'https://github.com/Naveen-671/AI-video-gen-automation',
    liveLinks: [],
    diagramId: 'video-factory',
    diagramCaption: 'Two-process local topology: FastAPI policy server + single-GPU worker daemon over SQLite WAL.',
    problem:
      'Automated video pipelines fail silently when LLMs control state transitions, metered APIs spike costs, or partial renders get published without review.',
    constraints:
      'Runs single-user on 127.0.0.1 with 14 GiB RAM / 6 GB VRAM (RTX 3050). Zero recurring metered API spend allowed by default; strict human sign-off required.',
    tradeoff:
      'Single-worker concurrency (1 GPU slot) and local SQLite WAL (`BEGIN IMMEDIATE`) instead of Redis/Celery—trades horizontal throughput for predictable memory and zero broker ops.',
    failureModes:
      'Worker pauses automatically if RAM < 3.0 GiB or disk < 10.0 GB; outbox pattern reconciles uncertain upload timeouts instead of blind re-posting; DB triggers block unapproved publishes.',
    metricBadge: '1 GPU slot · < 3 GiB RAM pause guard',
    invariants: [
      'Zero metered API spend enabled by default',
      'SHA-256 immutable approval binding before publish',
      'Single-worker lock: max 1 GPU render at a time',
      'Auto-pause if RAM < 3.0 GiB or Disk < 10.0 GB',
    ],
  },
  {
    id: 'vectorless-rag',
    index: '02',
    category: 'Retrieval & Document Reasoning',
    title: 'Hierarchical Vectorless RAG Agent',
    outcome:
      'Replaces embedding chunk search with PageIndex hierarchical JSON tree navigation for traceable, section-level PDF Q&A—zero vector DB hosting.',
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
    metricBadge: 'Zero vector DB cost · PageIndex ref: 98.7% FinanceBench*',
    comparison: {
      caption: 'Architectural comparison documented in Vectorless-RAG-Agent',
      headers: ['Dimension', 'Traditional Vector RAG', 'PageIndex Vectorless RAG'],
      rows: [
        ['Index Structure', 'Fixed token chunks + dense embeddings', 'Hierarchical JSON tree (Table of Contents)'],
        ['Retrieval Logic', 'Cosine KNN distance similarity', 'LLM-guided section tree navigation'],
        ['Explainability', 'Opaque chunk IDs & similarity scores', 'Traceable section titles, depth & page ranges'],
        ['Infrastructure', 'Hosted vector DB + embedding compute', 'Lightweight JSON index on disk ($0 standing DB)'],
      ],
    },
  },
  {
    id: 'form-field-detection',
    index: '03',
    category: 'Multimodal CV & Compliance',
    title: 'Hybrid Form Field Detection & Redaction API',
    outcome:
      'Local-first FastAPI pipeline pairing YOLO11 (FFDNet-L), PaddleOCR, and Qwen3.5-397B reasoning with deterministic coordinate-based PDF masking.',
    stack: ['Python', 'FastAPI', 'YOLO11 (FFDNet-L)', 'PaddleOCR', 'Qwen3.5 via NVIDIA NIM', 'PyMuPDF'],
    githubUrl: 'https://github.com/Naveen-671/form_field_detection',
    liveLinks: [],
    diagramId: 'form-field-detection',
    diagramCaption: 'Multi-stage per-page detector → OCR → VLM validation → deterministic pixel-coordinate redaction.',
    problem:
      'Detecting fillable text boxes, signatures, checkboxes, and radio buttons on real-world PDFs fails with OCR alone (misses blank boxes) or VLMs alone (hallucinated coordinates).',
    constraints:
      'Must run multi-page PDF redaction deterministically on the backend so sensitive fields are physically masked, never left in UI overlays.',
    tradeoff:
      'Combines fast local visual detection (FFDNet-L + PaddleOCR) with a remote 397B reasoning pass via NVIDIA NIM—higher precision on ambiguous layouts at the cost of per-page VLM API latency.',
    failureModes:
      'LLM classification hallucinations are filtered by a strict validation layer before coordinates reach PyMuPDF; low-confidence detections fail safe rather than silently shifting masks.',
    metricBadge: 'Related VLM/QLoRA domain work: +65% field recall',
  },
  {
    id: 'ai-web-builder',
    index: '04',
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
    metricBadge: 'Published in IJRASET · 2 Live Demos',
  },
  {
    id: 'closira-agent',
    index: '05',
    category: 'Stateful Agent Orchestration',
    title: 'Closira — LangGraph Support & Lead Agent',
    outcome:
      'Deterministic StateGraph customer-support workflow with Pydantic structured outputs, turn checkpointing, escalation logging, and SOP gap capture.',
    stack: ['Python', 'LangGraph', 'LangChain', 'Groq (Llama 3.3 70B)', 'Pydantic', 'MemorySaver'],
    githubUrl: 'https://github.com/Naveen-671/Closira-Agent',
    liveLinks: [],
    diagramId: 'closira-agent',
    diagramCaption: 'Conditional LangGraph routing with typed state persistence and structured JSON outputs at every node.',
    problem:
      'Prompt-only support chatbots leak unverified policies, drop lead fields mid-conversation, and fail to hand off high-risk clinical or billing enquiries to humans.',
    constraints:
      'Every node must emit Pydantic-validated structured output, persist state across multi-turn sessions, and record SOP gaps when policy docs lack answers.',
    tradeoff:
      'Explicit StateGraph nodes (Router → FAQ / Qualification / Escalation / Summary) with Groq Llama 3.3 70B give predictable control flow and low latency, at the expense of rigid edge definitions versus open-ended tool loops.',
    failureModes:
      'In-memory `MemorySaver` resets on process restart (must swap for PostgresSaver in production); escalation triggers write structured logs to disk rather than attempting risky auto-resolution.',
    metricBadge: '4 typed graph nodes · 100% schema-validated',
  },
  {
    id: 'financial-insight',
    index: '06',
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
    index: '07',
    category: 'Developer Tooling & Static Analysis',
    title: 'RepoLens — AST Architecture Visualizer',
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
    name: 'RepoLens',
    category: 'Full-Stack',
    stack: 'TypeScript · ts-morph · React Flow · Express · CLI',
    summary: 'AST-based GitHub repository architecture visualizer with interactive dependency graphs and a bundled CLI binary.',
    githubUrl: 'https://github.com/Naveen-671/RepoLens',
    liveUrl: 'https://repo-lens-eta.vercel.app',
  },
  {
    name: 'agentic-rag',
    category: 'RAG / ML',
    stack: 'Next.js 16 · React 19 · TypeScript · Tailwind v4',
    summary: 'Full-stack RAG web application scaffold exploring modern App Router architecture and responsive dark/light UX.',
    githubUrl: 'https://github.com/Naveen-671/agentic-rag',
  },
  {
    name: 'n8n-workflows',
    category: 'Automation',
    stack: 'n8n · Apify · Webhooks · WhatsApp API',
    summary: 'Lead-scraping, webhook routing, and conversational WhatsApp outreach workflows powering ScalePods automation.',
    githubUrl: 'https://github.com/Naveen-671/n8n-workflows',
  },
  {
    name: 'Chat-With-Web',
    category: 'RAG / ML',
    stack: 'Python · FastAPI · LangChain · Pinecone',
    summary: 'Web-content ingestion and semantic retrieval chatbot with context-grounded answers.',
    githubUrl: 'https://github.com/Naveen-671/Chat-With-Web',
  },
  {
    name: 'AI_short_video_generator_and_scheduler',
    category: 'Automation',
    stack: 'TypeScript · AI Agents · YouTube & IG APIs',
    summary: 'Early prototype exploring automated short-form video creation and cross-platform social scheduling.',
    githubUrl: 'https://github.com/Naveen-671/AI_short_video_generator_and_scheduler',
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
  {
    name: 'form_field_detection_mlModels',
    category: 'RAG / ML',
    stack: 'Python · ML Experiments',
    summary: 'Model evaluation and training scripts supporting the hybrid PDF form field detection pipeline.',
    githubUrl: 'https://github.com/Naveen-671/form_field_detection_mlModels',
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
  journal: 'IJRASET — Vol. 13, Issue XII · Dec 2025 (International Journal for Research in Applied Science & Engineering Technology)',
  summary:
    'Documents the real-time presence architecture, Fabric.js canvas synchronization, WebContainers browser runtime, and LLM-assisted code generation behind the AI Web Builder project.',
  url: 'https://www.ijraset.com/best-journal/collaborative-web-designing-platform-using-liveblocks',
} as const;
