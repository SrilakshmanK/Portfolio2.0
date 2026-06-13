export default function SectionHeader({ tag, title, accentWord }) {
  const parts = title.split(accentWord);

  return (
    <div className="mb-12">
      <span className="font-mono text-[13px] text-text-muted/70 block mb-3">
        &lt;{tag}&gt;
      </span>
      <h2 className="font-heading text-4xl font-bold text-text-primary tracking-tight">
        {parts[0]}
        <span className="text-accent-cyan">{accentWord}</span>
        {parts[1] || ''}
      </h2>
      <div className="w-[60px] h-[3px] bg-gradient-to-r from-accent-cyan to-transparent mt-3 rounded-sm" />
    </div>
  );
}
