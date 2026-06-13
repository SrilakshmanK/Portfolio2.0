import SectionHeader from '../ui/SectionHeader';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="projects" title="Featured Projects" accentWord="Projects" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(400px,1fr))] gap-6 flex-1 content-start max-md:grid-cols-1">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/projects&gt;
      </span>
    </section>
  );
}
