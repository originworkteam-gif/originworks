import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative px-6 md:px-12 py-12 border-t border-border z-10 bg-bg-card/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <a
            href="#hero"
            className="text-lg font-semibold tracking-tight text-text-primary hover:text-accent transition-colors"
          >
            Studio
          </a>
          <p className="text-xs text-text-muted mt-1">
            Websites · Ad Creative · Film for Brands
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary">
          <a
            href="mailto:originwork.team@gmail.com"
            className="flex items-center gap-2 hover:text-accent transition-colors"
          >
            <Mail size={14} className="text-accent" /> originwork.team@gmail.com
          </a>
          <span className="text-border hidden sm:inline">•</span>
          <a
            href="#work"
            className="hover:text-text-primary transition-colors"
          >
            Work
          </a>
          <a
            href="#services"
            className="hover:text-text-primary transition-colors"
          >
            Services
          </a>
          <a
            href="#contact"
            className="hover:text-text-primary transition-colors"
          >
            Start a project
          </a>
        </div>

        <p className="text-xs text-text-muted">
          © {new Date().getFullYear()} Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
