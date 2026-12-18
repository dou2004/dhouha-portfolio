import { Cloud, Container, ShieldCheck, Terminal, Workflow } from 'lucide-react';
import Section from './Section';
import { learning } from '../config/site';

const icons = { shield: ShieldCheck, workflow: Workflow, terminal: Terminal, container: Container, cloud: Cloud };

export default function Learning() {
  return (
    <Section
      id="learning"
      title="Currently learning"
      description="Topics I'm actively studying. I don't claim professional expertise in them yet."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {learning.items.map(({ title, icon, text }) => {
          const Icon = icons[icon];
          return (
            <li key={title} className="rounded-2xl border border-dashed border-accent/40 bg-surface/60 p-5">
              <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm text-muted">Also on my list: {learning.also.join(' and ')}.</p>
    </Section>
  );
}
