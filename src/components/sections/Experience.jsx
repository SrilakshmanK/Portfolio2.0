import SectionHeader from '../ui/SectionHeader';
import TimelineItem from '../ui/TimelineItem';
import { experiences } from '../../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="experience" title="Work Experience" accentWord="Experience" />

      <div className="relative pl-10 flex-1 max-md:pl-[30px]">
        {/* Timeline line */}
        <div className="absolute left-[11px] top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan to-border-base" />

        {experiences.map((exp) => (
          <TimelineItem key={exp.id} item={exp} />
        ))}
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/experience&gt;
      </span>
    </section>
  );
}
