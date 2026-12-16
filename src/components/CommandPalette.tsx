import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProfileData, ProjectItem } from '../types/portfolio';
import type { Theme } from '../hooks/useTheme';
import { SearchIcon } from './Icons';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
  profile: ProfileData;
  projects: ProjectItem[];
  theme: Theme;
  onToggleTheme: () => void;
  codeRainEnabled: boolean;
  onToggleCodeRain: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNotify,
  profile,
  projects,
  theme,
  onToggleTheme,
  codeRainEnabled,
  onToggleCodeRain,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const baseActions: CommandAction[] = [
      {
        id: 'nav-about',
        label: 'Go to About / Hero',
        group: 'Navigate',
        keywords: 'about home hero top',
        run: () => scrollTo('about'),
      },
      {
        id: 'nav-values',
        label: 'Go to Strengths & Values',
        group: 'Navigate',
        keywords: 'values strengths story teaching accessibility special needs',
        run: () => scrollTo('values'),
      },
      {
        id: 'nav-projects',
        label: 'Go to Featured Projects',
        group: 'Navigate',
        keywords: 'projects work anga360 soko dungeon wallet',
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-skills',
        label: 'Go to Tech Stack Matrix',
        group: 'Navigate',
        keywords: 'skills tech stack python fastapi react postgres',
        run: () => scrollTo('skills'),
      },
      {
        id: 'nav-experience',
        label: 'Go to Education & Experience',
        group: 'Navigate',
        keywords: 'education experience moringa machakos timeline',
        run: () => scrollTo('experience'),
      },
      {
        id: 'nav-contact',
        label: 'Go to Contact',
        group: 'Navigate',
        keywords: 'contact email message hire',
        run: () => scrollTo('contact'),
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        group: 'Preferences',
        keywords: 'theme dark light appearance mode',
        run: onToggleTheme,
      },
      {
        id: 'act-code-rain',
        label: `${codeRainEnabled ? 'Disable' : 'Enable'} Code Rain Effect`,
        group: 'Preferences',
        keywords: 'code rain background animation toggle',
        run: onToggleCodeRain,
      },
      {
        id: 'act-copy-email',
        label: `Copy Email (${profile.email})`,
        group: 'Actions',
        keywords: 'copy email gmail contact',
        run: () => {
          if (navigator.clipboard) {
            navigator.clipboard
              .writeText(profile.email)
              .then(() => onNotify(`Copied ${profile.email} to clipboard`))
              .catch(() => {
                window.location.href = `mailto:${profile.email}`;
              });
          } else {
            window.location.href = `mailto:${profile.email}`;
          }
        },
      },
      {
        id: 'act-print-cv',
        label: 'Open / Save CV as PDF',
        group: 'Actions',
        keywords: 'print pdf resume cv download',
        run: () => {
          if (profile.resumeUrl.endsWith('.html') || profile.resumeUrl.endsWith('.pdf')) {
            window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
          } else {
            window.print();
          }
        },
      },
    ];

    const projectLinks: CommandAction[] = projects
      .filter((project) => project.liveUrl || project.repoUrl)
      .map((project) => ({
        id: `proj-${project.id}`,
        label: `Open ${project.title.split(' — ')[0]} (${project.liveUrl ? 'Live' : 'GitHub'})`,
        group: 'Projects',
        keywords: `${project.title} ${project.stack.join(' ')}`,
        run: () => {
          window.open(project.liveUrl ?? project.repoUrl, '_blank', 'noopener,noreferrer');
        },
      }));

    const socialLinks: CommandAction[] = profile.socials.map((social) => ({
      id: `social-${social.platform}`,
      label: `Open ${social.label} Profile`,
      group: 'Links',
      keywords: `${social.label} ${social.platform}`,
      run: () => {
        window.open(social.href, '_blank', 'noopener,noreferrer');
      },
    }));

    return [...baseActions, ...projectLinks, ...socialLinks];
  }, [codeRainEnabled, onNotify, onToggleCodeRain, onToggleTheme, profile, projects, theme]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return actions;
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(trimmed) ||
        action.group.toLowerCase().includes(trimmed) ||
        action.keywords.toLowerCase().includes(trimmed)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10);

    const handleGlobalKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleGlobalKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  const execute = (action: CommandAction | undefined) => {
    if (!action) return;
    onClose();
    action.run();
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Developer command palette"
      onClick={onClose}
    >
      <div className="cmd-palette" onClick={(event) => event.stopPropagation()}>
        <div className="cmd-input-wrap">
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command, project, or section..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                onClose();
              } else if (event.key === 'ArrowDown' && filtered.length > 0) {
                event.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % filtered.length);
              } else if (event.key === 'ArrowUp' && filtered.length > 0) {
                event.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
              } else if (event.key === 'Enter') {
                event.preventDefault();
                execute(filtered[selectedIndex]);
              }
            }}
          />
          <span className="kbd">ESC</span>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands found.</div>
          ) : (
            filtered.map((action, index) => (
              <button
                key={action.id}
                type="button"
                role="option"
                aria-selected={index === selectedIndex}
                className={`cmd-item ${index === selectedIndex ? 'selected' : ''}`}
                onMouseEnter={() => setSelectedIndex(index)}
                onClick={() => execute(action)}
              >
                <span>{action.label}</span>
                <span className="cmd-item-group">{action.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
