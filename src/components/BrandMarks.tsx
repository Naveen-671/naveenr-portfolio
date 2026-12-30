import React from 'react';
import { OFFICIAL_ICONS } from './officialIcons';

export interface BrandProps {
  size?: number;
  className?: string;
}

function makeOfficialMark(slug: keyof typeof OFFICIAL_ICONS, overrideColor?: string): React.FC<BrandProps> {
  const spec = OFFICIAL_ICONS[slug];
  return function OfficialMark({ size = 15, className = '' }: BrandProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={overrideColor ?? spec.color}
        className={className}
        aria-hidden="true"
      >
        <path d={spec.d} />
      </svg>
    );
  };
}

/* ---- Official Simple Icons marks (35 exact brand vectors, zero CDN runtime) ---- */
export const ClaudeMark = makeOfficialMark('claude');
export const AnthropicMark = makeOfficialMark('anthropic');
export const HuggingFaceMark = makeOfficialMark('huggingface');
export const LangChainMark = makeOfficialMark('langchain');
export const LangGraphMark = makeOfficialMark('langgraph');
export const PydanticMark = makeOfficialMark('pydantic');
export const MCPMark = makeOfficialMark('modelcontextprotocol');

export const PythonMark = makeOfficialMark('python');
export const TypeScriptMark = makeOfficialMark('typescript');
export const JavaMark = makeOfficialMark('openjdk');
export const CMark = makeOfficialMark('c');

export const FastAPIMark = makeOfficialMark('fastapi');
export const NodeJSMark = makeOfficialMark('nodedotjs');
export const ExpressMark = makeOfficialMark('express');
export const TRPCMark = makeOfficialMark('trpc');

export const NextJSMark = makeOfficialMark('nextdotjs');
export const ReactMark = makeOfficialMark('react');
export const TailwindMark = makeOfficialMark('tailwindcss');

export const PostgresMark = makeOfficialMark('postgresql');
export const SupabaseMark = makeOfficialMark('supabase');
export const SQLiteMark = makeOfficialMark('sqlite');
export const MongoDBMark = makeOfficialMark('mongodb');
export const PrismaMark = makeOfficialMark('prisma');
export const QdrantMark = makeOfficialMark('qdrant');

export const DockerMark = makeOfficialMark('docker');
export const N8nMark = makeOfficialMark('n8n');
export const GitMark = makeOfficialMark('git');
export const PostmanMark = makeOfficialMark('postman');
export const VercelMark = makeOfficialMark('vercel');
export const FFmpegMark = makeOfficialMark('ffmpeg');

export const FreeCodeCampMark = makeOfficialMark('freecodecamp');
export const GitHubMark = makeOfficialMark('github');
export const LeetCodeMark = makeOfficialMark('leetcode');
export const GeeksforGeeksMark = makeOfficialMark('geeksforgeeks');

/* ---- Multi-color & non-SimpleIcons brand marks ---- */
export function GoogleMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

export function LinkedInMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#0A66C2" />
      <path d="M7.2 10v7.2H5V10h2.2zM6.1 6.7a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zM19 13.1v4.1h-2.2v-3.8c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3.9-.1.2-.1.4-.1.7v3.9h-2.2s0-6.5 0-7.2h2.2v1c.3-.5.9-1.2 2.1-1.2 1.5 0 2.8 1 2.8 3.3z" fill="#FFFFFF" />
    </svg>
  );
}

export function DeepLearningMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#E11D48" />
      <circle cx="12" cy="12" r="5.5" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export function OracleMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="6.5" width="21" height="11" rx="5.5" fill="none" stroke="#C74634" strokeWidth="2.8" />
    </svg>
  );
}

export function IBMMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g fill="#0F62FE">
        <rect x="2" y="5.5" width="20" height="1.4" />
        <rect x="2" y="8" width="20" height="1.4" />
        <rect x="4" y="10.5" width="16" height="1.4" />
        <rect x="4" y="13" width="16" height="1.4" />
        <rect x="2" y="15.5" width="20" height="1.4" />
        <rect x="2" y="18" width="20" height="1.4" />
      </g>
    </svg>
  );
}

export function CrewAIMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#FF5A50" />
      <circle cx="9.2" cy="10.2" r="2" fill="#FFFFFF" />
      <circle cx="14.8" cy="10.2" r="2" fill="#FFFFFF" />
      <path d="M7.5 16c1.2-1.8 7.8-1.8 9 0" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SQLMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="none" stroke="#336791" strokeWidth="1.6" />
      <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" fill="none" stroke="#336791" strokeWidth="1.6" />
    </svg>
  );
}

export function WebhookMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="6.5" r="2.6" fill="none" stroke="#C73A63" strokeWidth="1.6" />
      <circle cx="6.5" cy="17" r="2.6" fill="none" stroke="#C73A63" strokeWidth="1.6" />
      <circle cx="17.5" cy="17" r="2.6" fill="none" stroke="#C73A63" strokeWidth="1.6" />
      <path d="M10.8 8.8L7.8 14.6M13.2 8.8l3 5.8M9.1 17h5.8" stroke="#C73A63" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function LiveblocksMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="var(--ink)" />
      <path d="M6 7.5h12l-4.5 4.5H6zm12 9H6l4.5-4.5H18z" fill="var(--bg)" />
    </svg>
  );
}

export function ReactFlowMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="4" width="7" height="5" rx="1" fill="#FF0072" />
      <rect x="14" y="15" width="7" height="5" rx="1" fill="#FF0072" />
      <path d="M10 6.5c3.5 0 2 11 4 11" fill="none" stroke="#FF0072" strokeWidth="1.6" />
    </svg>
  );
}

export function FabricMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="#E06C75" strokeWidth="1.6" />
      <circle cx="9.5" cy="9.5" r="2.2" fill="#E06C75" />
      <path d="M6 17l5-5 3 3 4-4" fill="none" stroke="#E06C75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PineconeMark({ size = 15, className = '' }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3l3.2 4.5L12 11 8.8 7.5 12 3zm-4.5 7l3.2 4.5L7.5 18l-3.2-3.5L7.5 10zm9 0l3.2 4.5-3.2 3.5-3.2-3.5L16.5 10z" fill="#00A896" />
    </svg>
  );
}

export function getIssuerMark(issuer: string, certName = ''): React.FC<BrandProps> | null {
  const hay = `${issuer} ${certName}`.toLowerCase();
  if (hay.includes('claude')) return ClaudeMark;
  if (hay.includes('anthropic')) return AnthropicMark;
  if (hay.includes('hugging face') || hay.includes('huggingface')) return HuggingFaceMark;
  if (hay.includes('deeplearning')) return DeepLearningMark;
  if (hay.includes('oracle')) return OracleMark;
  if (hay.includes('ibm')) return IBMMark;
  if (hay.includes('google')) return GoogleMark;
  if (hay.includes('freecodecamp')) return FreeCodeCampMark;
  if (hay.includes('linkedin')) return LinkedInMark;
  return null;
}

export function getChannelMark(label: string): React.FC<BrandProps> | null {
  const key = label.toLowerCase();
  if (key.includes('github')) return GitHubMark;
  if (key.includes('linkedin')) return LinkedInMark;
  if (key.includes('hugging')) return HuggingFaceMark;
  if (key.includes('leetcode')) return LeetCodeMark;
  if (key.includes('geeksforgeeks')) return GeeksforGeeksMark;
  return null;
}

export const TOOL_MARKS: Record<string, React.FC<BrandProps>> = {
  Claude: ClaudeMark,
  Anthropic: AnthropicMark,
  LangChain: LangChainMark,
  LangGraph: LangGraphMark,
  CrewAI: CrewAIMark,
  MCP: MCPMark,
  Pydantic: PydanticMark,
  'Hugging Face': HuggingFaceMark,
  Python: PythonMark,
  TypeScript: TypeScriptMark,
  Java: JavaMark,
  SQL: SQLMark,
  C: CMark,
  FastAPI: FastAPIMark,
  'Node.js': NodeJSMark,
  Express: ExpressMark,
  tRPC: TRPCMark,
  Webhooks: WebhookMark,
  'Next.js': NextJSMark,
  React: ReactMark,
  'Tailwind CSS': TailwindMark,
  'Fabric.js': FabricMark,
  Liveblocks: LiveblocksMark,
  'React Flow': ReactFlowMark,
  PostgreSQL: PostgresMark,
  Supabase: SupabaseMark,
  SQLite: SQLiteMark,
  MongoDB: MongoDBMark,
  Prisma: PrismaMark,
  Qdrant: QdrantMark,
  Pinecone: PineconeMark,
  Docker: DockerMark,
  n8n: N8nMark,
  Git: GitMark,
  Postman: PostmanMark,
  Vercel: VercelMark,
  FFmpeg: FFmpegMark,
};
