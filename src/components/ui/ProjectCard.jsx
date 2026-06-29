import { useScrollReveal } from '../../hooks/useScrollReveal';

const projectIcons = {
  folder: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  ),
  home: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  shield: (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
),
};

export default function ProjectCard({ project }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      id={project.id}
      className={`bg-white/[0.03] border border-border-base rounded-[14px] p-7 transition-all duration-300 flex flex-col opacity-0 ${
        isVisible ? 'animate-fade-in' : ''
      } hover:border-border-hover hover:bg-white/[0.06] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]`}
    >
      <div className="flex justify-between items-start mb-5">
        <div className="w-11 h-11 flex items-center justify-center rounded-[10px] bg-accent-cyan/[0.08] text-accent-cyan">
          {projectIcons[project.icon] || projectIcons.folder}
        </div>
        <div className="flex gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live Demo"
            className="flex items-center justify-center w-9 h-9 rounded-lg text-text-muted transition-all duration-200 hover:text-text-primary hover:bg-white/[0.06]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Source Code"
            className="flex items-center justify-center w-9 h-9 rounded-lg text-text-muted transition-all duration-200 hover:text-text-primary hover:bg-white/[0.06]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
      <h3 className="font-heading text-lg font-semibold text-text-primary mb-3">
        {project.title}
      </h3>
      <p className="text-[13px] text-text-muted leading-relaxed mb-5 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-3 py-1 bg-accent-purple/[0.08] border border-accent-purple/15 rounded-full text-accent-purple"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
