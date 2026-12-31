interface MobileQuickNavProps {
  activeSection: string;
}

const MOBILE_TABS = [
  { id: 'about', label: 'About' },
  { id: 'values', label: 'Values' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'History' },
  { id: 'contact', label: 'Contact' },
];

export function MobileQuickNav({ activeSection }: MobileQuickNavProps) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Quick section navigation">
      {MOBILE_TABS.map((tab) => {
        const isActive = activeSection === tab.id;
        return (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={`mobile-bottom-link ${isActive ? 'active' : ''}`}
          >
            {tab.label}
          </a>
        );
      })}
    </nav>
  );
}
