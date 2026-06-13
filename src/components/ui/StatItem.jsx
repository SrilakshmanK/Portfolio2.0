import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCounterAnimation } from '../../hooks/useCounterAnimation';

export default function StatItem({ icon, target, label }) {
  const [ref, isVisible] = useScrollReveal(0.5);
  const displayValue = useCounterAnimation(target, isVisible);

  return (
    <div
      ref={ref}
      className="flex items-center gap-3 px-6 py-5 bg-[rgba(15,15,15,0.9)] transition-all duration-200 hover:bg-[rgba(20,20,20,0.95)]"
    >
      <div className="text-text-muted">{icon}</div>
      <span className="font-heading text-[28px] font-bold text-text-primary">
        {displayValue}
      </span>
      <span className="font-heading text-[28px] font-bold text-text-primary">+</span>
      <span
        className="text-xs text-text-muted leading-snug"
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </div>
  );
}
