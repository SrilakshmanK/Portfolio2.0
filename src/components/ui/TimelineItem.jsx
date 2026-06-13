import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function TimelineItem({ item }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      id={item.id}
      className={`relative pb-12 last:pb-0 opacity-0 ${isVisible ? 'animate-fade-in-left' : ''}`}
    >
      {/* Timeline dot */}
      <div className="absolute -left-[34px] top-1.5 w-3 h-3 rounded-full bg-bg-primary border-2 border-accent-cyan z-[1]" />

      {/* Content card */}
      <div className="bg-white/[0.03] border border-border-base rounded-xl px-7 py-6 transition-all duration-200 hover:border-border-hover hover:bg-white/[0.06]">
        <div className="flex justify-between items-start mb-4 gap-5 max-md:flex-col max-md:gap-2">
          <div>
            <h3 className="font-heading text-[17px] font-semibold text-text-primary">
              {item.title}
            </h3>
            <p className="text-[13px] text-accent-cyan mt-1">{item.company}</p>
          </div>
          <span className="font-mono text-xs text-text-muted whitespace-nowrap px-3 py-1 bg-white/[0.03] border border-border-base rounded-full">
            {item.date}
          </span>
        </div>
        <ul className="list-none">
          {item.details.map((detail, i) => (
            <li
              key={i}
              className="text-[13px] text-text-secondary leading-relaxed pl-4 relative mb-2 before:content-['▹'] before:absolute before:left-0 before:text-accent-cyan"
            >
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
