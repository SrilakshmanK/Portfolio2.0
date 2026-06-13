import { useState } from 'react';
import { useActiveSection } from './hooks/useActiveSection';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Roadmap from './components/sections/Roadmap';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';

const sectionIds = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'roadmap',
  'education',
  'contact',
];

export default function App() {
  const activeSection = useActiveSection(sectionIds);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  return (
    <div className="flex min-h-screen font-body text-text-primary overflow-x-hidden">
      <Sidebar
        activeSection={activeSection}
        isExpanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded((prev) => !prev)}
      />

      <main
        className={`flex-1 overflow-y-auto transition-[margin-left] duration-300 max-md:ml-0 max-md:mb-[70px] ${
          sidebarExpanded ? 'ml-sidebar-expanded' : 'ml-sidebar'
        }`}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Roadmap />
        <Education />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
