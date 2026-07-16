"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, User as UserIcon, LogOut } from "lucide-react";

interface HeaderProps {
  user: { id: number; email: string; name: string } | null;
}

export default function Header({ user }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-bg/85 backdrop-blur-xl border-b border-border/60 shadow-lg">
      <a
        href="#hero"
        className="text-lg font-semibold tracking-tight text-text-primary hover:text-accent transition-colors flex items-center gap-2"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
        Studio
      </a>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-8">
        <a
          href="#work"
          className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          Work
        </a>
        <a
          href="#services"
          className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          Services
        </a>
        <a
          href="#process"
          className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          Process
        </a>
        <a
          href="#contact"
          className="text-sm font-medium text-accent border border-accent/40 rounded-full px-5 py-2 hover:bg-accent hover:text-bg transition-all duration-300 shadow-sm"
        >
          Start a project
        </a>
        {user ? (
          <div className="flex items-center gap-4 pl-4 border-l border-border">
            <span className="text-sm font-medium text-text-primary flex items-center gap-1.5">
              <UserIcon size={14} className="text-accent" />
              {user.name}
            </span>
            <button
              onClick={handleLogout}
              title="Log out"
              className="text-text-muted hover:text-accent transition-colors p-1"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="text-sm font-medium text-text-secondary hover:text-accent transition-colors"
          >
            Sign in
          </Link>
        )}
      </nav>

      {/* Mobile menu button */}
      <button
        className="md:hidden text-text-primary p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg-card border-b border-border p-6 flex flex-col gap-5 md:hidden shadow-2xl backdrop-blur-2xl">
          <a
            href="#work"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-text-secondary hover:text-text-primary"
          >
            Work
          </a>
          <a
            href="#services"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-text-secondary hover:text-text-primary"
          >
            Services
          </a>
          <a
            href="#process"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-text-secondary hover:text-text-primary"
          >
            Process
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-accent hover:text-accent-hover"
          >
            Start a project
          </a>
          <div className="pt-2 border-t border-border flex items-center justify-between">
            {user ? (
              <>
                <span className="text-sm font-medium text-text-primary flex items-center gap-1.5">
                  <UserIcon size={14} className="text-accent" />
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs text-accent hover:underline flex items-center gap-1"
                >
                  <LogOut size={12} /> Log out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-sm font-medium text-accent hover:text-accent-hover"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
