import { CalendarDays, Clock, MapPin } from 'lucide-react';
import Section from './Section';
import { experience } from '../config/site';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" description="Hands-on work in a professional setting.">
      <div className="space-y-5">
        {experience.map((x) => (
          <article key={x.role} className="glass rounded-2xl p-6">
            <h3 className="font-display text-xl font-bold leading-snug">{x.role}</h3>
            <p className="mt-1 font-medium text-accent">{x.company}</p>

            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {x.location}
              </li>
              <li className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {x.period}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {x.duration}
              </li>
            </ul>

            <p className="mt-5 text-fg/90">{x.summary}</p>

            <h4 className="mt-5 text-sm font-semibold text-fg/90">Technologies</h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {x.tech.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
