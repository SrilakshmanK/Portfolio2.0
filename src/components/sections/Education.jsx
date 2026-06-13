import SectionHeader from '../ui/SectionHeader';
import EducationCard from '../ui/EducationCard';
import { educationList } from '../../data/education';

export default function Education() {
  return (
    <section id="education" className="min-h-auto px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="education" title="My Education" accentWord="Education" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-5 flex-1 content-start max-md:grid-cols-1">
        {educationList.map((item) => (
          <EducationCard key={item.id} item={item} />
        ))}
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/education&gt;
      </span>
    </section>
  );
}
