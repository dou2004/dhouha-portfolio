import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import Section from './Section';
import { profile } from '../config/site';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section id="contact" title="Contact" description="The best way to reach me is by email.">
      <div className="glass rounded-2xl p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold leading-snug sm:text-3xl">
          Open to internships, collaborations, and professional opportunities.
        </h3>
        <p className="mt-3 text-muted">
          If you have a project, a role, or a question, send me a message. I usually work in French and can collaborate in English.
        </p>

        <p className="mt-6 break-all font-mono text-sm text-accent">{profile.email}</p>

        <div className="mt-4 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send an email
          </a>
          <button type="button" onClick={copyEmail} className="btn btn-ghost">
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {copied ? 'Email address copied to clipboard' : ''}
        </p>
      </div>
    </Section>
  );
}
