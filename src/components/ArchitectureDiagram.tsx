import { useState } from 'react';
import { ArchitectureDiagramId } from '@/data/portfolio';

interface Props {
  id: ArchitectureDiagramId;
  caption: string;
}

interface ArchNodeSpec {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
  layer: string;
  detail: string;
  contract: string;
}

interface ArchEdgeSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}

interface DiagramSpec {
  banner: string;
  dashedFrame?: { x: number; y: number; w: number; h: number };
  nodes: ArchNodeSpec[];
  edges: ArchEdgeSpec[];
}

const DIAGRAMS: Record<ArchitectureDiagramId, DiagramSpec> = {
  'video-factory': {
    banner: 'LOCALHOST 127.0.0.1 · 2-PROCESS DETERMINISTIC TOPOLOGY',
    dashedFrame: { x: 12, y: 14, w: 616, h: 184 },
    nodes: [
      {
        id: 'ui',
        x: 26,
        y: 48,
        w: 130,
        h: 52,
        title: 'Next.js UI',
        sub: 'Static export · SSE',
        layer: 'Client',
        detail: 'Serves storyboard editor, MP4 preview, asset ingest, and explicit human approval gate over SSE.',
        contract: 'frontend/out · REST + SSE',
      },
      {
        id: 'api',
        x: 192,
        y: 48,
        w: 144,
        h: 52,
        title: 'FastAPI Policy',
        sub: 'Auth · Budgets · Audit',
        accent: true,
        layer: 'Control Plane',
        detail: 'Deterministic policy engine owning workflow state transitions, quota reservation, pause switch, and approval verification.',
        contract: '127.0.0.1:8000 · Session auth',
      },
      {
        id: 'db',
        x: 372,
        y: 48,
        w: 132,
        h: 52,
        title: 'SQLite (WAL)',
        sub: 'BEGIN IMMEDIATE',
        layer: 'Persistence',
        detail: 'Atomic job leasing, heartbeats, expired lease recovery, and DB triggers blocking unauthorized publishing.',
        contract: 'data/factory.db · FK ON',
      },
      {
        id: 'outbox',
        x: 528,
        y: 48,
        w: 86,
        h: 52,
        title: 'Outbox',
        sub: 'Idempotent',
        layer: 'Egress',
        detail: 'Fail-closed publishing queue; uncertain network timeouts trigger reconciliation rather than blind re-upload.',
        contract: 'SHA-256 bound approval',
      },
      {
        id: 'store',
        x: 26,
        y: 128,
        w: 154,
        h: 52,
        title: 'Content Store',
        sub: 'data/media/<sha256>',
        layer: 'Storage',
        detail: 'Content-addressed immutable media artifacts guaranteeing approvals bind to the exact final render checksum.',
        contract: 'Immutable SHA-256',
      },
      {
        id: 'ffmpeg',
        x: 214,
        y: 128,
        w: 162,
        h: 52,
        title: 'FFmpeg + QA',
        sub: 'ASS · AAC · ffprobe',
        layer: 'Media Engine',
        detail: 'Declarative 9:16 composition combining stills, ASS subtitles, and AAC narration, verified by rule-based ffprobe QA.',
        contract: '1080×1920 technical check',
      },
      {
        id: 'worker',
        x: 410,
        y: 128,
        w: 204,
        h: 52,
        title: 'Worker Daemon (1 GPU)',
        sub: 'RAM ≥ 3 GiB · Disk ≥ 10 GB',
        accent: true,
        layer: 'Execution',
        detail: 'Single background process enforcing 1 GPU-bound render slot at a time; auto-pauses when host RAM or disk falls below thresholds.',
        contract: 'Lease + heartbeat loop',
      },
    ],
    edges: [
      { x1: 156, y1: 74, x2: 192, y2: 74, label: 'SSE' },
      { x1: 336, y1: 74, x2: 372, y2: 74, label: 'SQL' },
      { x1: 504, y1: 74, x2: 528, y2: 74 },
      { x1: 438, y1: 100, x2: 438, y2: 128, label: 'lease' },
      { x1: 410, y1: 154, x2: 376, y2: 154 },
      { x1: 214, y1: 154, x2: 180, y2: 154, label: 'sha256' },
    ],
  },

  'vectorless-rag': {
    banner: 'STRUCTURE-FIRST RETRIEVAL · ZERO VECTOR DATABASE',
    nodes: [
      {
        id: 'pdf',
        x: 24,
        y: 50,
        w: 104,
        h: 54,
        title: 'PDF Upload',
        sub: 'Filings / specs',
        layer: 'Input',
        detail: 'Accepts multi-page structured documents (SEC filings, contracts, technical manuals) where headings and tables carry meaning.',
        contract: 'Multi-page PDF stream',
      },
      {
        id: 'parse',
        x: 156,
        y: 50,
        w: 122,
        h: 54,
        title: 'PyMuPDF + Docling',
        sub: 'Layout → Markdown',
        layer: 'Parsing',
        detail: 'Extracts structural Markdown preserving heading depth, tables, and page boundaries rather than blind token chunking.',
        contract: 'Hierarchy + page refs',
      },
      {
        id: 'index',
        x: 306,
        y: 50,
        w: 124,
        h: 54,
        title: 'PageIndex',
        sub: 'JSON tree on disk',
        accent: true,
        layer: 'Index',
        detail: 'Constructs a lightweight hierarchical JSON tree mirroring a human Table of Contents—eliminates standing vector DB cost.',
        contract: 'Tree nodes + line spans',
      },
      {
        id: 'nav',
        x: 458,
        y: 50,
        w: 158,
        h: 54,
        title: 'LLM Tree Navigator',
        sub: 'Groq · ToC reasoning',
        accent: true,
        layer: 'Reasoning',
        detail: 'Scans tree summaries to pick exact target sections before reading full text, replacing cosine similarity "vibe search".',
        contract: 'Structured node IDs',
      },
      {
        id: 'tools',
        x: 410,
        y: 132,
        w: 206,
        h: 50,
        title: 'Hybrid Tool Loop',
        sub: 'Client + server tool calls',
        layer: 'Orchestration',
        detail: 'Coordinates FastAPI backend tools and React UI tools inside a LangChain agent loop for multi-step Q&A.',
        contract: 'Typed tool invocation',
      },
      {
        id: 'read',
        x: 170,
        y: 132,
        w: 196,
        h: 50,
        title: 'Exact Section Read',
        sub: 'Page / line citations',
        layer: 'Grounding',
        detail: 'Fetches full section content verbatim along with traceable titles, depths, and page/line ranges for verification.',
        contract: 'Verbatim span lookup',
      },
      {
        id: 'ans',
        x: 24,
        y: 132,
        w: 104,
        h: 50,
        title: 'Answer',
        sub: 'Traceable',
        layer: 'Output',
        detail: 'Returns grounded synthesis linked directly back to document sections rather than opaque chunk IDs.',
        contract: 'Answer + citations',
      },
    ],
    edges: [
      { x1: 128, y1: 77, x2: 156, y2: 77 },
      { x1: 278, y1: 77, x2: 306, y2: 77, label: 'MD' },
      { x1: 430, y1: 77, x2: 458, y2: 77, label: 'Tree' },
      { x1: 537, y1: 104, x2: 537, y2: 132 },
      { x1: 410, y1: 157, x2: 366, y2: 157 },
      { x1: 170, y1: 157, x2: 128, y2: 157 },
    ],
  },

  'form-field-detection': {
    banner: 'HYBRID VISUAL + OCR + VLM PIPELINE · BACKEND REDACTION',
    nodes: [
      {
        id: 'pages',
        x: 24,
        y: 66,
        w: 92,
        h: 58,
        title: 'PDF Pages',
        sub: 'Rasterized',
        layer: 'Ingest',
        detail: 'Splits multi-page uploaded PDFs into per-page raster frames while tracking original PDF coordinate transforms.',
        contract: 'FastAPI upload → pages',
      },
      {
        id: 'yolo',
        x: 152,
        y: 36,
        w: 140,
        h: 48,
        title: 'FFDNet-L',
        sub: 'YOLO11 detector',
        layer: 'Vision',
        detail: 'Fine-tuned on CommonForms to visually locate blank text boxes, signatures, checkboxes, radio buttons, and initials.',
        contract: 'Pixel bboxes + class',
      },
      {
        id: 'ocr',
        x: 152,
        y: 112,
        w: 140,
        h: 48,
        title: 'PaddleOCR',
        sub: 'Text + bboxes',
        layer: 'OCR',
        detail: 'Extracts surrounding field labels and spatial text boxes so ambiguous visual regions retain semantic context.',
        contract: 'Text spans + coords',
      },
      {
        id: 'vlm',
        x: 328,
        y: 66,
        w: 132,
        h: 58,
        title: 'Qwen3.5 VLM',
        sub: '397B via NIM',
        accent: true,
        layer: 'Reasoning',
        detail: 'Multimodal reasoning pass via NVIDIA NIM resolving edge-case field types and grouping related labels.',
        contract: 'OpenAI-compatible API',
      },
      {
        id: 'val',
        x: 488,
        y: 36,
        w: 128,
        h: 48,
        title: 'Validator',
        sub: 'Filter hallucination',
        layer: 'Safety Gate',
        detail: 'Schema and geometry check rejecting hallucinated boxes or invalid field classes before masking executes.',
        contract: 'Strict coord bounds',
      },
      {
        id: 'mask',
        x: 488,
        y: 112,
        w: 128,
        h: 48,
        title: 'PyMuPDF Mask',
        sub: 'Backend redaction',
        accent: true,
        layer: 'Output',
        detail: 'Applies deterministic pixel-coordinate redaction directly on the PDF backend—no client-only CSS overlays.',
        contract: 'Masked PDF artifact',
      },
    ],
    edges: [
      { x1: 116, y1: 82, x2: 152, y2: 60 },
      { x1: 116, y1: 108, x2: 152, y2: 136 },
      { x1: 292, y1: 60, x2: 328, y2: 84, label: 'BBox' },
      { x1: 292, y1: 136, x2: 328, y2: 108, label: 'Text' },
      { x1: 460, y1: 82, x2: 488, y2: 60 },
      { x1: 552, y1: 84, x2: 552, y2: 112 },
    ],
  },

  'ai-web-builder': {
    banner: 'REAL-TIME CANVAS + MULTI-MODEL SANDBOXED CODEGEN',
    nodes: [
      {
        id: 'canvas',
        x: 24,
        y: 44,
        w: 138,
        h: 50,
        title: 'Fabric.js Canvas',
        sub: 'Liveblocks sync',
        layer: 'Collaboration',
        detail: 'Multi-user vector canvas editor with real-time cursors, presence awareness, and synced layers via Liveblocks.',
        contract: 'CRDT room state',
      },
      {
        id: 'chat',
        x: 24,
        y: 118,
        w: 138,
        h: 50,
        title: 'Chat + Image',
        sub: 'tRPC + Clerk auth',
        layer: 'Prompt UI',
        detail: 'Authenticated prompt & screenshot interface with credit gating (15 free / 700 pro credits per week) and rate limits.',
        contract: 'tRPC 11 typed routes',
      },
      {
        id: 'agents',
        x: 202,
        y: 74,
        w: 152,
        h: 62,
        title: 'Inngest AI Agents',
        sub: 'GPT · Gemini · Qwen',
        accent: true,
        layer: 'Codegen',
        detail: 'Event-driven multi-model agent workflows converting visual layouts or natural-language prompts into full Next.js fragments.',
        contract: 'DeepSeek / Llama / NIM',
      },
      {
        id: 'e2b',
        x: 394,
        y: 44,
        w: 126,
        h: 50,
        title: 'E2B Sandbox',
        sub: 'Isolated execution',
        layer: 'Cloud Runtime',
        detail: 'Executes generated untrusted code inside ephemeral cloud sandboxes and exposes live preview URLs safely.',
        contract: 'Ephemeral microVM',
      },
      {
        id: 'wc',
        x: 394,
        y: 118,
        w: 126,
        h: 50,
        title: 'WebContainers',
        sub: 'In-browser Next.js',
        layer: 'Local Runtime',
        detail: 'Boots Node/Next.js directly in the visitor browser for instant interactive previews without local setup.',
        contract: 'COOP/COEP browser VM',
      },
      {
        id: 'prisma',
        x: 546,
        y: 74,
        w: 70,
        h: 62,
        title: 'Prisma',
        sub: 'History',
        layer: 'Database',
        detail: 'Persists projects, full chat transcripts, and versioned code fragments so users recover cleanly from bad builds.',
        contract: 'Prisma 6.11 ORM',
      },
    ],
    edges: [
      { x1: 162, y1: 69, x2: 202, y2: 92 },
      { x1: 162, y1: 143, x2: 202, y2: 120 },
      { x1: 354, y1: 92, x2: 394, y2: 69 },
      { x1: 354, y1: 120, x2: 394, y2: 143 },
      { x1: 520, y1: 69, x2: 546, y2: 92 },
      { x1: 520, y1: 143, x2: 546, y2: 120 },
    ],
  },

  'closira-agent': {
    banner: 'LANGGRAPH STATEGRAPH · PYDANTIC STRUCTURED OUTPUTS',
    nodes: [
      {
        id: 'turn',
        x: 24,
        y: 78,
        w: 92,
        h: 52,
        title: 'User Turn',
        sub: 'CLI / stream',
        layer: 'Input',
        detail: 'Streams inbound SMB clinic enquiries into LangGraph.stream() with persistent thread state.',
        contract: 'messages[] state',
      },
      {
        id: 'router',
        x: 148,
        y: 74,
        w: 116,
        h: 60,
        title: 'Router Node',
        sub: 'Llama 3.3 70B',
        accent: true,
        layer: 'Routing',
        detail: 'Classifies user intent using Groq-hosted Llama 3.3 70B with strict Pydantic output validation.',
        contract: 'Typed route enum',
      },
      {
        id: 'faq',
        x: 308,
        y: 30,
        w: 142,
        h: 34,
        title: 'FAQ Node',
        layer: 'SOP',
        detail: 'Answers grounded clinic enquiries strictly from the SOP document; records missing answers as SOP gaps.',
        contract: 'sop_gaps[] append',
      },
      {
        id: 'qual',
        x: 308,
        y: 72,
        w: 142,
        h: 34,
        title: 'Qualification Node',
        layer: 'Lead Capture',
        detail: 'Extracts structured lead attributes incrementally across multi-turn conversations into typed state.',
        contract: 'lead_info schema',
      },
      {
        id: 'esc',
        x: 308,
        y: 114,
        w: 142,
        h: 34,
        title: 'Escalation Node',
        accent: true,
        layer: 'Safety Handoff',
        detail: 'Flags risky or unresolved requests, sets escalation_flag, and writes structured audit logs for human follow-up.',
        contract: 'escalation_flag = true',
      },
      {
        id: 'sum',
        x: 308,
        y: 156,
        w: 142,
        h: 34,
        title: 'Summary Node',
        layer: 'Wrap-up',
        detail: 'Generates final structured session summary with lead info, open questions, and SOP improvement signals.',
        contract: 'Structured JSON report',
      },
      {
        id: 'mem',
        x: 488,
        y: 58,
        w: 128,
        h: 48,
        title: 'MemorySaver',
        sub: 'Turn checkpoints',
        layer: 'State',
        detail: 'Persists graph state across turns in-process; swap to PostgresSaver for durable multi-replica production.',
        contract: 'thread_id checkpoint',
      },
      {
        id: 'logs',
        x: 488,
        y: 120,
        w: 128,
        h: 48,
        title: 'logs/',
        sub: 'Escalation + gaps',
        layer: 'Audit',
        detail: 'Disk audit sink capturing escalation events and unanswered policy gaps so ops can tighten SOP docs.',
        contract: 'Structured log output',
      },
    ],
    edges: [
      { x1: 116, y1: 104, x2: 148, y2: 104 },
      { x1: 264, y1: 84, x2: 308, y2: 47 },
      { x1: 264, y1: 96, x2: 308, y2: 89 },
      { x1: 264, y1: 112, x2: 308, y2: 131 },
      { x1: 264, y1: 124, x2: 308, y2: 173 },
      { x1: 450, y1: 89, x2: 488, y2: 82 },
      { x1: 450, y1: 131, x2: 488, y2: 144 },
    ],
  },

  'financial-insight': {
    banner: 'PARALLEL DOCUMENT NLP + GROUNDED RAG FALLBACK',
    nodes: [
      {
        id: 'doc',
        x: 24,
        y: 76,
        w: 106,
        h: 56,
        title: 'Report Input',
        sub: 'PyPDF / DOCX',
        layer: 'Ingest',
        detail: 'Normalizes uploaded financial and legal documents into clean sentence streams via PyPDF and python-docx.',
        contract: 'REST multipart upload',
      },
      {
        id: 'ner',
        x: 166,
        y: 30,
        w: 154,
        h: 42,
        title: 'spaCy NER',
        sub: 'ORG · DATE · MONEY',
        layer: 'Extraction',
        detail: 'Deterministic entity extraction (`en_core_web_sm`) powering inline text highlights and frequency charts.',
        contract: 'Typed entity spans',
      },
      {
        id: 'finbert',
        x: 166,
        y: 83,
        w: 154,
        h: 42,
        title: 'FinBERT',
        sub: 'Sentence sentiment',
        accent: true,
        layer: 'Scoring',
        detail: 'Domain-tuned `ProsusAI/finbert` classifier scoring every sentence positive, neutral, or negative for heatmap views.',
        contract: 'Sentence polarity scores',
      },
      {
        id: 'groq',
        x: 166,
        y: 136,
        w: 154,
        h: 42,
        title: 'Groq Clauses',
        sub: 'High / Med / Low risk',
        layer: 'Legal LLM',
        detail: 'Fast `llama-3.1-8b-instant` extraction grouping liability, payment, and termination clauses by risk tier.',
        contract: 'Risk-tiered JSON',
      },
      {
        id: 'vec',
        x: 364,
        y: 72,
        w: 132,
        h: 64,
        title: 'Pinecone / RAM',
        sub: 'Gemini embeddings',
        layer: 'Vector Store',
        detail: 'Uses Google `text-embedding-004` stored in Pinecone, with an automatic in-memory fallback for zero-key local runs.',
        contract: 'Semantic top-k lookup',
      },
      {
        id: 'ui',
        x: 524,
        y: 72,
        w: 92,
        h: 64,
        title: 'React UI',
        sub: 'RAG Q&A',
        accent: true,
        layer: 'Frontend',
        detail: 'Interactive dashboard combining Recharts distributions, entity highlights, sentiment views, and grounded document chat.',
        contract: 'Vite + Radix + Recharts',
      },
    ],
    edges: [
      { x1: 130, y1: 86, x2: 166, y2: 51 },
      { x1: 130, y1: 104, x2: 166, y2: 104 },
      { x1: 130, y1: 122, x2: 166, y2: 157 },
      { x1: 320, y1: 51, x2: 364, y2: 90 },
      { x1: 320, y1: 104, x2: 364, y2: 104 },
      { x1: 320, y1: 157, x2: 364, y2: 118 },
      { x1: 496, y1: 104, x2: 524, y2: 104 },
    ],
  },

  repolens: {
    banner: 'STATIC AST ANALYSIS · INTERACTIVE DEPENDENCY GRAPH',
    nodes: [
      {
        id: 'clone',
        x: 24,
        y: 74,
        w: 110,
        h: 56,
        title: 'simple-git',
        sub: 'Clone / scan',
        layer: 'Ingest',
        detail: 'Clones target repository or reads local workspace path via both the Express server and bundled `repolens` CLI binary.',
        contract: 'bin: repolens',
      },
      {
        id: 'glob',
        x: 162,
        y: 74,
        w: 108,
        h: 56,
        title: 'fast-glob',
        sub: 'Filter modules',
        layer: 'Discovery',
        detail: 'Selects source files while excluding noise/build folders so monorepo parsing stays bounded and predictable.',
        contract: 'Filtered file manifest',
      },
      {
        id: 'ast',
        x: 300,
        y: 70,
        w: 132,
        h: 64,
        title: 'ts-morph AST',
        sub: 'Imports & symbols',
        accent: true,
        layer: 'Parser',
        detail: 'Builds a deterministic TypeScript/JS Abstract Syntax Tree extracting real import edges and exported symbols without LLM guessing.',
        contract: 'Graph nodes + edges',
      },
      {
        id: 'express',
        x: 460,
        y: 38,
        w: 156,
        h: 48,
        title: 'Express API',
        sub: 'gzip compression',
        layer: 'Backend',
        detail: 'Serves normalized architecture JSON with `compression` middleware and Vitest-covered graph transformation logic.',
        contract: 'REST JSON payload',
      },
      {
        id: 'flow',
        x: 460,
        y: 114,
        w: 156,
        h: 48,
        title: 'React Flow UI',
        sub: 'Interactive map',
        accent: true,
        layer: 'Visualization',
        detail: 'Renders pan/zoom dependency graphs so engineers understand repo architecture visually before touching code.',
        contract: 'React 18 + React Flow',
      },
    ],
    edges: [
      { x1: 134, y1: 102, x2: 162, y2: 102 },
      { x1: 270, y1: 102, x2: 300, y2: 102, label: 'files' },
      { x1: 432, y1: 88, x2: 460, y2: 62, label: 'AST' },
      { x1: 538, y1: 86, x2: 538, y2: 114, label: 'JSON' },
    ],
  },
};

export default function ArchitectureDiagram({ id, caption }: Props) {
  const spec = DIAGRAMS[id];
  const defaultNode = spec.nodes.find((n) => n.accent) ?? spec.nodes[0];
  const [selectedId, setSelectedId] = useState<string>(defaultNode.id);
  const activeNode = spec.nodes.find((n) => n.id === selectedId) ?? defaultNode;
  const markerId = `arch-arrow-${id}`;

  return (
    <figure className="w-full">
      <div
        className="w-full overflow-x-auto border border-[var(--rule)] bg-[var(--bg-subtle)] p-3 sm:p-4"
        style={{ borderRadius: 'var(--radius-sm)' }}
      >
        <svg
          viewBox="0 0 640 208"
          role="group"
          aria-label={`${caption} Select any node to inspect its engineering contract.`}
          className="block w-full min-w-[520px] h-auto"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L7,3.5 L0,7 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          {spec.dashedFrame && (
            <rect
              x={spec.dashedFrame.x}
              y={spec.dashedFrame.y}
              width={spec.dashedFrame.w}
              height={spec.dashedFrame.h}
              rx={2}
              fill="none"
              stroke="var(--rule)"
              strokeDasharray="4 3"
            />
          )}

          <text
            x={24}
            y={28}
            style={{
              fill: 'var(--accent)',
              fontFamily: 'var(--font-mono)',
              fontSize: 8.5,
              fontWeight: 500,
              letterSpacing: '0.04em',
            }}
          >
            {spec.banner}
          </text>

          {/* Edges */}
          {spec.edges.map((edge, idx) => {
            const mx = (edge.x1 + edge.x2) / 2;
            const my = (edge.y1 + edge.y2) / 2;
            return (
              <g key={idx}>
                <line
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  stroke="var(--ink-muted)"
                  strokeWidth={1.1}
                  markerEnd={`url(#${markerId})`}
                />
                {edge.label && (
                  <g>
                    <rect
                      x={mx - edge.label.length * 3 - 3}
                      y={my - 7}
                      width={edge.label.length * 6 + 6}
                      height={12}
                      rx={1.5}
                      fill="var(--bg-subtle)"
                    />
                    <text
                      x={mx}
                      y={my + 2}
                      textAnchor="middle"
                      style={{
                        fill: 'var(--ink-muted)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 7.5,
                      }}
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Interactive nodes */}
          {spec.nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            const isHighlighted = isSelected || (node.accent && selectedId === '');
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.title} (${node.layer}): ${node.detail}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={2}
                  fill={isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke={
                    isHighlighted
                      ? 'var(--accent)'
                      : node.accent
                        ? 'var(--accent)'
                        : 'var(--rule-strong)'
                  }
                  strokeWidth={isSelected ? 1.75 : node.accent ? 1.25 : 1}
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.sub ? node.y + node.h / 2 - 3 : node.y + node.h / 2 + 3.5}
                  textAnchor="middle"
                  style={{
                    fill: isSelected || node.accent ? 'var(--accent)' : 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10.2,
                    fontWeight: isSelected ? 600 : 500,
                  }}
                >
                  {node.title}
                </text>
                {node.sub && (
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 + 10.5}
                    textAnchor="middle"
                    style={{
                      fill: 'var(--ink-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 8.3,
                    }}
                  >
                    {node.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live node inspection readout strip */}
      <div
        className="mt-2 border border-[var(--rule)] bg-[var(--bg-elevated)] px-3.5 py-2.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
        style={{ borderRadius: 'var(--radius-sm)' }}
        aria-live="polite"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono-tech text-[11px]">
            <span className="font-medium text-[var(--accent)] uppercase tracking-[0.05em]">
              {activeNode.title}
            </span>
            <span className="text-[var(--ink-muted)]">/ {activeNode.layer}</span>
          </div>
          <p className="mt-0.5 text-[12.5px] leading-[1.5] text-[var(--ink-secondary)]">
            {activeNode.detail}
          </p>
        </div>
        <span className="shrink-0 font-mono-tech text-[10.5px] text-[var(--ink-muted)] whitespace-nowrap">
          {activeNode.contract}
        </span>
      </div>

      <figcaption className="mt-2 font-mono-tech text-[11px] leading-relaxed text-[var(--ink-muted)]">
        FIG. {caption} (Hover or click any node to inspect.)
      </figcaption>
    </figure>
  );
}
