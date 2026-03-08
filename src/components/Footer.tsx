import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Naveen R. Built with ❤️
        </p>
        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: 'https://github.com/Naveen-671' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/naveen-r-4413822a1/' },
            { icon: Mail, href: 'mailto:naveenr08012005@gmail.com' },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label={href}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
