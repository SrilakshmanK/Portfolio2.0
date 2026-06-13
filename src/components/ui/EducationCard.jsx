import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function EducationCard({ item }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      id={item.id}
      className={`bg-white/[0.03] border border-border-base rounded-xl p-6 transition-all duration-200 opacity-0 ${
        isVisible ? 'animate-fade-in' : ''
      } hover:border-border-hover hover:bg-white/[0.06] hover:-translate-y-0.5`}
    >
      <div className="flex justify-between items-center mb-4 text-accent-cyan">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
        <span className="font-mono text-xs text-text-muted px-3 py-1 bg-white/[0.03] border border-border-base rounded-full">
          {item.year}
        </span>
      </div>
      <h3 className="font-heading text-base font-semibold text-text-primary mb-1.5">
        {item.degree}
      </h3>
      <p className="text-[13px] text-text-muted">{item.institute}</p>
    </div>
  );
}
