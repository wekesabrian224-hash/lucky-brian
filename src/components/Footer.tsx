interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {year} {name}. Built with React, TypeScript &amp; Vite.
        </span>
        <a href="#about" className="text-link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
