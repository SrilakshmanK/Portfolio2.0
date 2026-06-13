import { useRef, useCallback } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useTypingAnimation } from '../../hooks/useTypingAnimation';
import StatItem from '../ui/StatItem';

const typingTexts = [
  '>_Hello , I\'m',
  '>_Welcome to my portfolio',
  '>_Let\'s build together',
];

const stats = [
  {
    target: 2,
    label: 'Projects<br>Completed',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    target: 1,
    label: 'Years<br>Coding',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    target: 10,
    label: 'Technologies<br>Learned',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    target: 100,
    label: 'Problems<br>Solved',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const { currentText } = useTypingAnimation(typingTexts);
  const [heroLeftRef, heroLeftVisible] = useScrollReveal();
  const [heroRightRef, heroRightVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();
  const codeCardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = codeCardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / 50;
    const deltaY = (e.clientY - centerY) / 50;

    card.style.transform = `perspective(1000px) rotateY(${deltaX * 0.3}deg) rotateX(${-deltaY * 0.3}deg)`;
    card.style.transition = '';
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = codeCardRef.current;
    if (!card) return;

    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => {
      if (card) card.style.transition = '';
    }, 500);
  }, []);

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen px-[60px] pt-10 pb-10 relative flex flex-col justify-center max-lg:px-10 max-md:px-5"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Available Badge */}
      <div className="absolute top-7 right-10 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[1.5px] text-text-secondary max-md:top-4 max-md:right-4 max-md:text-[9px]">
        <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
        AVAILABLE FOR OPPORTUNITIES
      </div>

      <div className="grid grid-cols-2 gap-[60px] items-center flex-1 max-w-[1400px] max-lg:grid-cols-1 max-lg:gap-10">
        {/* Hero Left */}
        <div
          ref={heroLeftRef}
          className={`flex flex-col opacity-0 ${heroLeftVisible ? 'animate-fade-in-left' : ''}`}
        >
          <p className="font-mono text-base text-text-secondary mb-6 flex items-center gap-0.5">
            {currentText}
            <span className="inline-block text-accent-green animate-blink font-light">|</span>
          </p>

          <h2 className="font-heading text-lg font-normal tracking-[8px] text-text-secondary mb-2 max-md:text-sm max-md:tracking-[4px]">
            S R I L A K S H M A N &nbsp; K
          </h2>
          <h1 className="font-heading text-[72px] font-bold leading-none text-text-primary tracking-wider max-lg:text-[60px] max-md:text-[40px] max-md:tracking-tight">
            FULL STACK
          </h1>
          <h1 className="font-heading text-[72px] font-bold leading-none tracking-[6px] text-transparent hero-title-outline mb-5 max-lg:text-[60px] max-md:text-[40px] max-md:tracking-tight">
            DEVELOPER
          </h1>

          <div className="w-[60px] h-0.5 bg-text-muted/70 my-5" />

          <p className="text-[15px] text-text-secondary leading-[1.8] mb-8">
            Building scalable web applications<br />
            and exploring modern solutions.
          </p>

          <div className="flex gap-4 max-md:flex-col">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, '#projects')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-border-base text-text-primary text-[13px] font-medium rounded-lg transition-all duration-200 hover:border-text-secondary hover:bg-white/[0.06] hover:-translate-y-px"
            >
              <span>View Projects</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
            <a
              href="/Myresume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-border-base text-text-primary text-[13px] font-medium rounded-lg transition-all duration-200 hover:border-text-secondary hover:bg-white/[0.06] hover:-translate-y-px"
            >
              <span>Download Resume</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Hero Right - Code Card */}
        <div
          ref={heroRightRef}
          className={`flex justify-end max-lg:justify-start opacity-0 ${heroRightVisible ? 'animate-fade-in-right' : ''}`}
        >
          <div
            ref={codeCardRef}
            className="code-card-wrapper bg-[rgba(20,20,20,0.8)] border border-border-base rounded-xl w-full max-w-[440px] backdrop-blur-[10px] overflow-hidden max-lg:max-w-[500px]"
          >
            <div className="flex gap-1.5 px-4 py-3.5 border-b border-border-base">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="p-5">
              <pre className="font-mono text-[12.5px] leading-[1.7] overflow-x-auto">
                <code>
                  <span className="text-code-keyword">const</span>{' '}
                  <span className="text-code-variable">developer</span>{' '}
                  <span className="text-code-operator">=</span> {'{'}
                  {'\n\n'}
                  {'  '}<span className="text-code-property">name</span>:{' '}
                  <span className="text-code-string">"Srilakshman K"</span>,
                  {'\n\n'}
                  {'  '}<span className="text-code-property">role</span>:{' '}
                  <span className="text-code-string">"Full Stack Developer"</span>,
                  {'\n\n'}
                  {'  '}<span className="text-code-property">education</span>:{' '}
                  <span className="text-code-string">"MCA , B.sc Information Tech"</span>,
                  {'\n\n'}
                  {'  '}<span className="text-code-property">focus</span>: [
                  <span className="text-code-string">"Web Development"</span>,{' '}
                  <span className="text-code-string">"AI Integration"</span>,
                  {'\n'}
                  {'          '}
                  <span className="text-code-string">"Problem Solving"</span>],
                  {'\n\n'}
                  {'  '}<span className="text-code-property">currentlyLearning</span>: [
                  <span className="text-code-string">"Python"</span>,{' '}
                  <span className="text-code-string">"DSA"</span>,{' '}
                  <span className="text-code-string">"Docker"</span>],
                  {'\n\n'}
                  {'  '}<span className="text-code-property">goal</span>:{' '}
                  <span className="text-code-string">"Build scalable software with</span>
                  {'\n'}
                  {'        '}
                  <span className="text-code-string">real-world impact"</span>
                  {'\n\n'}
                  {'};'}
                </code>
              </pre>
              <p className="font-mono text-[12.5px] text-code-operator mt-3 pt-2 border-t border-border-base">
                &gt; Let's build something great together!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div
        ref={statsRef}
        className={`grid grid-cols-4 gap-px bg-border-base border border-border-base rounded-xl overflow-hidden mt-10 max-lg:grid-cols-2 max-md:grid-cols-2 opacity-0 ${statsVisible ? 'animate-fade-in' : ''}`}
      >
        {stats.map((stat, i) => (
          <StatItem key={i} icon={stat.icon} target={stat.target} label={stat.label} />
        ))}
      </div>

      {/* Page Indicator */}
      <div className="flex justify-center pt-6">
        <div className="w-10 h-1 bg-text-muted/70 rounded-sm" />
      </div>
    </section>
  );
}
