import Section from './Section';
import ProjectCard from './ProjectCard';
import { projects } from '../config/site';

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" description="Academic and personal projects, from full-stack platforms to interactive web experiments.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </Section>
  );
}
