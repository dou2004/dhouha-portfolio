import { ExternalLink, Gamepad2, GraduationCap, Github, Leaf, Ticket } from 'lucide-react';
import { profile } from '../config/site';

const icons = { graduation: GraduationCap, ticket: Ticket, leaf: Leaf, gamepad: Gamepad2 };

function Preview({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="aspect-[16/9] w-full object-cover" />;
  }
  const Icon = icons[project.icon] ?? GraduationCap;
  return (
    <div
      role="img"
      aria-label={`${project.title} preview placeholder`}
      className="relative aspect-[16/9] overflow-hidden border-b border-line bg-gradient-to-br from-accent2/25 via-accent/10 to-transparent"
    >
      <div className="flex items-center gap-1.5 border-b border-line/70 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
      </div>
      <div className="absolute inset-0 top-8 grid place-items-center" aria-hidden="true">
        <div className="text-center">
          <Icon className="mx-auto h-12 w-12 text-accent/80" strokeWidth={1.5} />
          <p className="mt-2 font-mono text-xs text-muted">Screenshot placeholder</p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const isProfileLink = project.repoUrl === profile.github;

  return (
    <article className="glass flex flex-col overflow-hidden rounded-2xl transition-colors duration-200 hover:border-accent/50">
      <Preview project={project} />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold leading-snug">{project.title}</h3>
        <p className="text-sm text-accent">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        {project.features.length > 0 && (
          <details className="group mt-4 text-sm">
            <summary className="cursor-pointer font-medium text-fg/90 marker:text-accent">Main features</summary>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-accent">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </details>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={isProfileLink ? 'Repository link not set yet. Opens my GitHub profile.' : undefined}
            className="btn btn-ghost !px-4 !py-2"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            {isProfileLink ? 'GitHub profile' : 'Source code'}
            <span className="sr-only"> for {project.title}</span>
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-4 !py-2">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
              <span className="sr-only"> of {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
