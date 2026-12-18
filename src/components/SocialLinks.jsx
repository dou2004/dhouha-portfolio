import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../config/site';

const base =
  'grid h-10 w-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent/60 hover:text-accent';

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      <li>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={base}>
          <Github className="h-5 w-5" aria-hidden="true" />
        </a>
      </li>
      <li>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={base}>
          <Linkedin className="h-5 w-5" aria-hidden="true" />
        </a>
      </li>
      <li>
        <a href={`mailto:${profile.email}`} aria-label="Send an email" className={base}>
          <Mail className="h-5 w-5" aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
