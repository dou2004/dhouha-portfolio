import { Building2, CalendarDays } from 'lucide-react';
import Section from './Section';
import { education } from '../config/site';

export default function Education() {
  return (
    <Section id="education" title="Education" description="From experimental sciences to network and systems security.">
      <ol className="relative ml-3 space-y-8 border-l border-line pl-8">
        {education.map((e) => (
          <li key={e.title} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[2.45rem] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent ${
                e.current ? 'bg-accent ring-4 ring-accent/20' : 'bg-canvas'
              }`}
            />
            <article className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-display text-lg font-semibold leading-snug">{e.title}</h3>
                {e.current && (
                  <span className="rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent">In progress</span>
                )}
              </div>
              {e.level && <p className="mt-1 text-sm text-fg/80">{e.level}</p>}
              <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {e.institution}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-muted">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                {e.period}
              </p>
              {e.note && <p className="chip mt-3">{e.note}</p>}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
