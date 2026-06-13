import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import SkillTag from '../ui/SkillTag';
import { skillCategories } from '../../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="skills" title="Technical Skills" accentWord="Skills" />

      <div className="grid grid-cols-3 gap-5 flex-1 content-start max-lg:grid-cols-2 max-md:grid-cols-1">
        {skillCategories.map((category, index) => (
          <SkillCategory key={category.id} category={category} index={index} />
        ))}
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/skills&gt;
      </span>
    </section>
  );
}

function SkillCategory({ category, index }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`bg-white/[0.03] border border-border-base rounded-xl p-6 transition-all duration-200 opacity-0 ${
        isVisible ? 'animate-fade-in' : ''
      } hover:border-border-hover hover:bg-white/[0.06] hover:-translate-y-0.5`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <h3 className="font-heading text-[15px] font-semibold text-text-primary flex items-center gap-2.5 mb-4 pb-3 border-b border-border-base">
        <span className="text-accent-cyan">{category.icon}</span>
        {category.label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.tags.map((tag) => (
          <SkillTag key={tag} label={tag} />
        ))}
      </div>
    </div>
  );
}
