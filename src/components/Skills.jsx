import { BookOpen, Code2, Database, Layers, Wrench } from 'lucide-react';
import Section from './Section';
import { skills } from '../config/site';

const icons = { code: Code2, layers: Layers, database: Database, wrench: Wrench };

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" description="What I use to build and ship web applications.">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.groups.map(({ title, icon, items }) => {
          const Icon = icons[icon];
          return (
            <article key={title} className="rounded-2xl border border-line bg-surface/70 p-5">
              <h3 className="flex items-center gap-3 font-display text-lg font-semibold">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <aside
        aria-labelledby="learning-skills-title"
        className="mt-4 rounded-2xl border border-dashed border-accent/50 bg-accent/5 p-5"
      >
        <h3 id="learning-skills-title" className="flex items-center gap-3 font-display text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          Currently learning
        </h3>
        <p className="mt-2 text-sm text-muted">Actively studying. Not presented as professional expertise.</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.learning.map((s) => (
            <li key={s} className="inline-flex items-center rounded-lg border border-dashed border-accent/50 px-2.5 py-1 text-xs font-medium text-accent">
              {s}
            </li>
          ))}
        </ul>
      </aside>
    </Section>
  );
}
