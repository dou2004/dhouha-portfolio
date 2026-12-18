import { GraduationCap, Compass } from 'lucide-react';
import Section from './Section';
import { about } from '../config/site';

export default function About() {
  return (
    <Section id="about" title="About me" description="Who I am and what I'm aiming for.">
      <div className="max-w-prose space-y-4 text-lg leading-relaxed text-fg/90">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-surface/70 p-5">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
            Academic background
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{about.academic}</p>
        </article>
        <article className="rounded-2xl border border-line bg-surface/70 p-5">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
            Career interests
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {about.interests.map((i) => (
              <li key={i} className="chip">
                {i}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
