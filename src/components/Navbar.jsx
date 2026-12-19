import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export function HeroLogo({ className = 'h-7' }) {
  return <img src="/logo/hero-logo.png" alt="Hero MotoCorp" className={`${className} w-auto object-contain`} />;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const links = [
    { to: '/', label: 'Home', active: pathname === '/' && !hash },
    { to: '/#gallery', label: 'Memories', active: pathname === '/' && hash === '#gallery' },
    { to: '/#notes', label: 'Notes', active: pathname.startsWith('/note') || hash === '#notes' },
  ];
  const cls = (a) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${a ? 'bg-ink/10 text-ink' : 'text-muted hover:text-ink'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 glass">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Home" className="flex items-center gap-3">
          <HeroLogo className="h-8 sm:h-9" />
          <span aria-hidden="true" className="hidden h-6 w-px bg-line sm:block" />
          <span className="hidden sm:block"><Logo /></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={cls(l.active)}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-4 py-3 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={cls(l.active)} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
