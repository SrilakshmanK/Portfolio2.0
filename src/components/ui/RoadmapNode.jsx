import { useScrollReveal } from '../../hooks/useScrollReveal';

const statusStyles = {
  completed: {
    dot: 'border-accent-green bg-accent-green',
    line: 'bg-accent-green',
    badge: 'text-accent-green bg-accent-green/10',
  },
  'in-progress': {
    dot: 'border-accent-cyan bg-bg-primary shadow-[0_0_0_4px_rgba(0,212,255,0.15)]',
    line: 'bg-gradient-to-b from-accent-cyan to-border-base',
    badge: 'text-accent-cyan bg-accent-cyan/10',
  },
  upcoming: {
    dot: 'border-text-muted bg-bg-primary',
    line: 'bg-border-base',
    badge: 'text-text-muted bg-white/[0.04]',
  },
};

export default function RoadmapNode({ phase, isLast }) {
  const [ref, isVisible] = useScrollReveal();
  const styles = statusStyles[phase.status] || statusStyles.upcoming;

  const statusLabel =
    phase.status === 'completed'
      ? 'Completed'
      : phase.status === 'in-progress'
        ? 'In Progress'
        : 'Upcoming';

  return (
    <div
      ref={ref}
      id={phase.id}
      className={`flex gap-6 relative pl-10 pb-8 opacity-0 ${isVisible ? 'animate-fade-in' : ''}`}
    >
      {/* Connecting line */}
      {!isLast && (
        <div className={`absolute left-[11px] top-3 bottom-0 w-px ${styles.line}`} />
      )}

      {/* Dot */}
      <div className={`absolute left-1 top-1.5 w-4 h-4 rounded-full border-2 z-[1] transition-all duration-200 ${styles.dot}`} />

      {/* Content */}
      <div className="bg-white/[0.03] border border-border-base rounded-xl px-6 py-5 flex-1 transition-all duration-200 hover:border-border-hover hover:bg-white/[0.06]">
        <span className="font-mono text-[11px] text-text-muted/70 tracking-wider mb-1 block">
          {phase.phase}
        </span>
        <h3 className="font-heading text-base font-semibold text-text-primary mb-1.5">
          {phase.title}
        </h3>
        <p className="text-[13px] text-text-muted leading-relaxed mb-2.5">
          {phase.description}
        </p>
        <span className={`font-mono text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded inline-block ${styles.badge}`}>
          {statusLabel}
        </span>
      </div>
    </div>
  );
}
