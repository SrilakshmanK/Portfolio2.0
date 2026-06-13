export default function InfoCard({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 px-5 py-4 bg-white/[0.03] border border-border-base rounded-[10px] transition-all duration-200 hover:border-border-hover hover:bg-white/[0.06] hover:translate-x-1">
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-cyan/[0.08] text-accent-cyan shrink-0">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-0.5">
          {label}
        </span>
        <span className="text-[13px] text-text-secondary">{value}</span>
      </div>
    </div>
  );
}
