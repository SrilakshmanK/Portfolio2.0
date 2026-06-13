export default function ContactItem({ item }) {
  return (
    <a
      href={item.href}
      target={item.target || undefined}
      rel={item.target ? 'noopener noreferrer' : undefined}
      id={`contact-${item.id}`}
      className="flex items-center gap-4 px-[18px] py-3.5 bg-white/[0.03] border border-border-base rounded-[10px] transition-all duration-200 cursor-pointer hover:border-border-hover hover:bg-white/[0.06] hover:translate-x-1"
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-accent-cyan/[0.08] text-accent-cyan shrink-0">
        {item.icon}
      </div>
      <div>
        <span className="block text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-0.5">
          {item.label}
        </span>
        <span className="block text-[13px] text-text-secondary">{item.value}</span>
      </div>
    </a>
  );
}
