import { useState, useEffect } from 'react';
import { Menu, X, FileText, Monitor, MonitorOff } from 'lucide-react';
import { useResumeModal } from '@/hooks/useResumeModal';
import { Button } from '@/components/ui/button';
import { use3DMode } from '@/hooks/use3DMode';
import { toast } from 'sonner';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certs', href: '#education' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#hero');
  const [scrolled, setScrolled] = useState(false);
  const { enabled: is3D, toggle: toggle3D } = use3DMode();

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href));
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((s) => s && observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleToggle3D = () => {
    toggle3D();
    toast(is3D ? '3D Mode disabled — lighter experience' : '3D Mode enabled — immersive visuals', {
      duration: 2000,
    });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-strong shadow-lg shadow-background/50' : 'bg-transparent'}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#hero" className="text-lg font-bold gradient-text animate-shimmer bg-[length:200%_100%]">
          Naveen R
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm px-3 py-1.5 rounded-lg transition-all duration-300 ${
                active === l.href
                  ? 'text-primary bg-primary/10 font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              {l.label}
            </a>
          ))}
          
          {/* 3D Mode Toggle */}
          <button
            onClick={handleToggle3D}
            className={`ml-2 p-2 rounded-lg text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
              is3D
                ? 'text-primary bg-primary/10 shadow-[0_0_12px_-3px_hsla(var(--neon-blue)/0.4)]'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
            aria-label={is3D ? 'Disable 3D mode' : 'Enable 3D mode'}
            title={is3D ? '3D Mode: ON' : '3D Mode: OFF'}
          >
            {is3D ? <Monitor size={14} className="animate-pulse" /> : <MonitorOff size={14} />}
            <span className="hidden lg:inline">3D</span>
          </button>

          <Button size="sm" className="gap-2 ml-2 glow-blue" onClick={() => useResumeModal.getState().setOpen(true)}>
            <FileText className="h-3.5 w-3.5" /> Resume
          </Button>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={handleToggle3D}
            className={`p-2 rounded-lg transition-all duration-300 ${is3D ? 'text-primary shadow-[0_0_10px_-3px_hsla(var(--neon-blue)/0.4)]' : 'text-muted-foreground'}`}
            aria-label={is3D ? 'Disable 3D mode' : 'Enable 3D mode'}
          >
            {is3D ? <Monitor size={18} className="animate-pulse" /> : <MonitorOff size={18} />}
          </button>
          <button
            className="text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-strong border-t border-border animate-fade-in">
          <div className="container mx-auto py-4 px-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-sm py-2.5 px-3 rounded-lg transition-all duration-300 ${
                  active === l.href
                    ? 'text-primary bg-primary/10 font-medium'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {l.label}
              </a>
            ))}
            <Button size="sm" className="gap-2 w-fit mt-2 glow-blue" onClick={() => { setOpen(false); useResumeModal.getState().setOpen(true); }}>
              <FileText className="h-3.5 w-3.5" /> Resume
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
