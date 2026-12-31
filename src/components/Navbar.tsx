import { useEffect, useState } from 'react';
import type { Theme } from '../hooks/useTheme';
import { CloseIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon, TerminalIcon } from './Icons';

interface NavbarProps {
  handle: string;
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  codeRainEnabled: boolean;
  onToggleCodeRain: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'values', label: 'Strengths', href: '#values' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Background', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({
  handle,
  activeSection,
  theme,
  onToggleTheme,
  codeRainEnabled,
  onToggleCodeRain,
  onOpenCommandPalette,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#about"
          className="brand"
          aria-label="Scroll to top"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">&lt;/&gt;</span>
          <span>{handle}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title="Quick Command Palette (Ctrl+K)"
          >
            <SearchIcon />
            <span className="cmd-trigger-label">Search</span>
            <span className="kbd">Ctrl+K</span>
          </button>
          <button
            type="button"
            className={`icon-btn ${codeRainEnabled ? 'active' : ''}`}
            onClick={onToggleCodeRain}
            aria-pressed={codeRainEnabled}
            aria-label={
              codeRainEnabled ? 'Turn off falling code effect' : 'Turn on falling code effect'
            }
            title={codeRainEnabled ? 'Code Rain: On' : 'Code Rain: Off'}
          >
            <TerminalIcon />
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Espresso Brown' : 'Midnight Dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'Espresso Brown' : 'Midnight Dark'} theme`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="/cv.html"
          target="_blank"
          rel="noreferrer"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          View / Save CV ↗
        </a>
      </nav>
    </header>
  );
}
