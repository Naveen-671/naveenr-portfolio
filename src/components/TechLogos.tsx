interface LogoProps {
  size?: number;
  className?: string;
}

export function PythonLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M11.9 1C6.4 1 6.8 3.3 6.8 3.3l.01 2.4h5.2v.7H4.5S1 5.9 1 11.5s3.1 5.4 3.1 5.4h1.8v-2.6s-.1-3.1 3-3.1h5.2s3 .05 3-2.9V4.3S17.6 1 11.9 1zm-2.9 1.9a1 1 0 110 2 1 1 0 010-2z" fill="#3776AB"/>
      <path d="M12.1 23c5.5 0 5.1-2.3 5.1-2.3l-.01-2.4h-5.2v-.7h7.5s3.5.4 3.5-5.2-3.1-5.4-3.1-5.4h-1.8v2.6s.1 3.1-3 3.1H9.9s-3-.05-3 2.9v3.9S6.4 23 12.1 23zm2.9-1.9a1 1 0 110-2 1 1 0 010 2z" fill="#FFD43B"/>
    </svg>
  );
}

export function ReactLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB"/>
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>
      </g>
    </svg>
  );
}

export function TypeScriptLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#3178C6"/>
      <path d="M5 12h6v1.5H9.5V19h-2v-5.5H5V12zm8.5 0h2.3l1.8 4.5L19.4 12h2.1l-3 7h-2.1l-3-7z" fill="white"/>
    </svg>
  );
}

export function NodeJSLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12 1.5l9.5 5.5v11L12 23.5 2.5 18V7L12 1.5z" fill="#339933"/>
      <path d="M12 6v12l-5-3V9l5-3z" fill="#fff" opacity="0.3"/>
    </svg>
  );
}

export function DockerLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M13.98 11.08h2.12v1.9h1.07c.49-.31.93-.72 1.2-1.2.37-.66.43-1.47.23-2.19-.76.46-1.6.63-2.48.63h-.32c-.67-1.5-2.19-2.38-3.9-2.38-1.53 0-2.84.75-3.6 1.96l-.26.44.48.16c.47.16.95.4 1.36.72H6.42v1.9h2.12v1.9H6.42v1.9h2.12v.95h1.9v-.95h2.12v-1.9h-2.12v-1.9h2.12v-1.9H10.54v-1.9h3.44v1.57z" fill="#2496ED"/>
      <rect x="6.5" y="11" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
      <rect x="8.5" y="11" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
      <rect x="10.5" y="11" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
      <rect x="12.5" y="11" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
      <rect x="8.5" y="9" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
      <rect x="10.5" y="9" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
      <rect x="10.5" y="7" width="1.8" height="1.7" rx=".2" fill="#2496ED"/>
    </svg>
  );
}

export function GoogleLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export function IBMLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#0530AD"/>
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="monospace">IBM</text>
    </svg>
  );
}

export function OracleLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#F80000"/>
      <text x="12" y="15" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="sans-serif">ORACLE</text>
    </svg>
  );
}

export function HuggingFaceLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="12" fill="#FFD21E"/>
      <circle cx="9" cy="10" r="1.5" fill="#1A1A1A"/>
      <circle cx="15" cy="10" r="1.5" fill="#1A1A1A"/>
      <path d="M8 15c1.5 2 6.5 2 8 0" stroke="#1A1A1A" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function CourseraLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#0056D2"/>
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">C</text>
    </svg>
  );
}

export function LinkedInLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#0A66C2"/>
      <path d="M6 10v8h2.5v-8H6zm1.25-1.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM10.5 10v8H13v-4.5c0-1.1.9-1.5 1.5-1.5s1.2.5 1.2 1.5V18h2.5v-5c0-2.5-1.5-3.5-3-3.5-1.2 0-1.9.6-2.2 1V10h-2.5z" fill="white"/>
    </svg>
  );
}

import freeCodeCampLogoSrc from '@/assets/freecodecamp_logo.png';

export function FreeCodeCampLogo({ size = 20, className }: LogoProps) {
  return (
    <img src={freeCodeCampLogoSrc} width={size} height={size} alt="freeCodeCamp" className={`rounded-sm ${className || ''}`} />
  );
}

export function LangChainLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#1C3C3C"/>
      <path d="M7 8l5-3 5 3v6l-5 3-5-3V8z" stroke="#00A67E" strokeWidth="1.5" fill="none"/>
      <circle cx="12" cy="12" r="2" fill="#00A67E"/>
    </svg>
  );
}

export function N8nLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#EA4B71"/>
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold" fontFamily="monospace">n8n</text>
    </svg>
  );
}

export function GitLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M23.546 10.93L13.067.452a1.55 1.55 0 00-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 012.327 2.341l2.66 2.66a1.838 1.838 0 11-1.103 1.03l-2.48-2.48v6.53a1.838 1.838 0 11-1.51-.048V8.79a1.838 1.838 0 01-.998-2.41L7.62 3.636.452 10.806a1.55 1.55 0 000 2.188l10.48 10.477a1.55 1.55 0 002.186 0l10.43-10.43a1.55 1.55 0 000-2.188" fill="#F05032"/>
    </svg>
  );
}

export function VercelLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12 2L2 19.5h20L12 2z" fill="white"/>
    </svg>
  );
}

export function JavaLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#ED8B00"/>
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="serif">J</text>
    </svg>
  );
}

export function FastAPILogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#009688"/>
      <path d="M13 4L7 13h5l-1 7 6-9h-5l1-7z" fill="white"/>
    </svg>
  );
}

export function MongoDBLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12.5 2c0 3.07-3 5.5-3 8.5a3 3 0 003 3 3 3 0 003-3C15.5 7.5 12.5 5.07 12.5 2z" fill="#4DB33D"/>
      <path d="M12 13.5v8.5s.5 0 .5-.5v-8h-.5z" fill="#3F9B34"/>
      <rect x="11.5" y="13" width="1" height="9" rx=".5" fill="#4DB33D" opacity="0.5"/>
    </svg>
  );
}

export function PostgreSQLLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#336791"/>
      <path d="M12 5a5 5 0 00-5 5c0 3 2 5 5 7 3-2 5-4 5-7a5 5 0 00-5-5z" fill="white" opacity="0.3"/>
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="monospace">PG</text>
    </svg>
  );
}

export function SQLLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#CC2927"/>
      <text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">SQL</text>
    </svg>
  );
}

export function TailwindLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#06B6D4"/>
    </svg>
  );
}

export function HTMLLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M3 2l1.578 17.824L12 22l7.468-2.175L21 2H3zm14.256 5.996H9.35l.25 2.784h7.376l-.75 8.34L12 20.4v.015l-.06.017-4.196-1.164-.288-3.232h2.733l.147 1.65 1.664.45 1.664-.45.174-1.94H7.93L7.2 7.97h9.782l-.726.026z" fill="#E44D26"/>
    </svg>
  );
}

export function CSSLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M3 2l1.578 17.824L12 22l7.468-2.175L21 2H3zm14.256 5.996l-.494 5.545-.352 3.945L12 18.8v.014l-.06.018-4.196-1.164-.288-3.232h2.733l.147 1.65 1.664.45 1.664-.45.174-1.94H7.93l-.496-5.572-.106-1.178h9.782l-.208 2.326-.226 2.524H9.35l.25 2.784h5.026l-.37 4.146z" fill="#1572B6"/>
    </svg>
  );
}

export function ExpressLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#333333"/>
      <text x="12" y="15" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="monospace">EX</text>
    </svg>
  );
}

export function NextJSLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="11" fill="black" stroke="white" strokeWidth="1"/>
      <path d="M10 8v8l6-4z" fill="white"/>
    </svg>
  );
}

export function PineconeLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#1A1A2E"/>
      <path d="M12 4l2 4-2 2-2-2 2-4zm0 8l2 4-2 2-2-2 2-4z" fill="#00C4B4"/>
    </svg>
  );
}

export function ChromaDBLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#FF6F61"/>
      <circle cx="9" cy="12" r="3" fill="#FFD700" opacity="0.8"/>
      <circle cx="15" cy="12" r="3" fill="#4169E1" opacity="0.8"/>
      <circle cx="12" cy="9" r="3" fill="#32CD32" opacity="0.8"/>
    </svg>
  );
}

export function PostmanLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#FF6C37"/>
      <circle cx="12" cy="12" r="5" fill="white" opacity="0.3"/>
      <path d="M10 9l5 3-5 3V9z" fill="white"/>
    </svg>
  );
}

export function AnthropicLogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="3" fill="#F0F0F0"/>
      <path d="M7 17L12 7L17 17M10 13H14" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export function DeepLearningAILogo({ size = 20, className }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect width="24" height="24" rx="12" fill="#F83151"/>
      <circle cx="12" cy="12" r="6" stroke="white" strokeWidth="2" fill="none"/>
      <circle cx="12" cy="12" r="3" fill="white"/>
    </svg>
  );
}

// Map skill/provider names to their logo components
export const techLogoMap: Record<string, React.FC<LogoProps>> = {
  'Python': PythonLogo,
  'React': ReactLogo,
  'TypeScript': TypeScriptLogo,
  'Node.js': NodeJSLogo,
  'Docker': DockerLogo,
  'Google': GoogleLogo,
  'IBM': IBMLogo,
  'Oracle': OracleLogo,
  'HuggingFace': HuggingFaceLogo,
  'Hugging Face': HuggingFaceLogo,
  'Coursera': CourseraLogo,
  'LinkedIn': LinkedInLogo,
  'freeCodeCamp': FreeCodeCampLogo,
  'LangChain': LangChainLogo,
  'n8n': N8nLogo,
  'Git': GitLogo,
  'Vercel': VercelLogo,
  'Java': JavaLogo,
  'FastAPI': FastAPILogo,
  'MongoDB': MongoDBLogo,
  'PostgreSQL': PostgreSQLLogo,
  'SQL': SQLLogo,
  'TailwindCSS': TailwindLogo,
  'HTML': HTMLLogo,
  'CSS': CSSLogo,
  'Express.js': ExpressLogo,
  'Next.js': NextJSLogo,
  'Pinecone': PineconeLogo,
  'ChromaDB': ChromaDBLogo,
  'Postman': PostmanLogo,
  'Anthropic': AnthropicLogo,
  'DeepLearning.AI': DeepLearningAILogo,
};

// Get a logo for a provider name (checks partial matches)
export function getProviderLogo(provider: string): React.FC<LogoProps> | null {
  for (const [key, Logo] of Object.entries(techLogoMap)) {
    if (provider.toLowerCase().includes(key.toLowerCase())) {
      return Logo;
    }
  }
  return null;
}
