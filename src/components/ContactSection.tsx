import { type FormEvent, useState } from 'react';
import type { ContactConfig, ProfileData } from '../types/portfolio';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

interface ContactSectionProps {
  profile: ProfileData;
  contact: ContactConfig;
}

export function ContactSection({ profile, contact }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (contact.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatusMessage('Message sent! Thanks for reaching out — I will reply shortly.');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatusMessage(
          `Could not submit via form endpoint. Please email me directly at ${profile.email}.`
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Opening your email client with a pre-filled draft.');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Contact</span>
          <h2 className="section-title">{contact.heading}</h2>
          <p className="section-subtitle">{contact.subheading}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-identity">
              {profile.avatarUrl && (
                <img
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt ?? `${profile.name} portrait`}
                  className="contact-avatar"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div>
                <h3 className="skill-card-title" style={{ marginBottom: 2 }}>
                  Direct channels
                </h3>
                <p className="skill-card-subtitle" style={{ marginBottom: 0 }}>
                  {contact.responseTime} · {profile.location} ({profile.timezone})
                </p>
              </div>
            </div>

            <div className="email-copy-box">
              <span className="email-text">{profile.email}</span>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                onClick={handleCopyEmail}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="hero-socials">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span>{social.label}</span>
                  <ArrowUpRightIcon />
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Jordan Lee"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="jordan@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Project or role details</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell me about what you're building or the role you're hiring for..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {statusMessage && (
                <div className="form-feedback" role="status" aria-live="polite">
                  {statusMessage}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
