export default function SkillTag({ label }) {
  return (
    <span className="font-mono text-xs px-3.5 py-1.5 bg-accent-cyan/[0.06] border border-accent-cyan/[0.12] rounded-md text-text-secondary transition-all duration-200 hover:bg-accent-cyan/[0.12] hover:border-accent-cyan/25 hover:text-accent-cyan">
      {label}
    </span>
  );
}
