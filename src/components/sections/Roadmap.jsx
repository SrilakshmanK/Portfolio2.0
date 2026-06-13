import SectionHeader from '../ui/SectionHeader';
import RoadmapNode from '../ui/RoadmapNode';
import { roadmapPhases } from '../../data/roadmap';

export default function Roadmap() {
  return (
    <section id="roadmap" className="min-h-screen px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="roadmap" title="Learning Roadmap" accentWord="Roadmap" />

      <div className="flex-1 flex items-center">
        <div className="w-full relative flex flex-col">
          {roadmapPhases.map((phase, i) => (
            <RoadmapNode
              key={phase.id}
              phase={phase}
              isLast={i === roadmapPhases.length - 1}
            />
          ))}
        </div>
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/roadmap&gt;
      </span>
    </section>
  );
}
