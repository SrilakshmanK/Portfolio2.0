import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import InfoCard from '../ui/InfoCard';

const aboutInfoCards = [
  {
    label: 'Education',
    value: 'MCA — RVS College, Coimbatore',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Kovilpatti, TN — Open to Relocation',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'srilakshmank26@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 90800 78264',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];

export default function About() {
  const [textRef, textVisible] = useScrollReveal();
  const [cardsRef, cardsVisible] = useScrollReveal();

  return (
    <section id="about" className="min-h-screen px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="about" title="About Me" accentWord="Me" />

      <div className="grid grid-cols-2 gap-12 flex-1 content-start max-lg:grid-cols-1 max-lg:gap-8">
        <div
          ref={textRef}
          className={`opacity-0 ${textVisible ? 'animate-fade-in-left' : ''}`}
        >
          <p className="text-[17px] leading-[1.8] text-text-secondary mb-5">
            Results-driven{' '}
            <span className="text-accent-cyan font-semibold">Full Stack Developer</span>{' '}
            with hands-on internship experience building scalable, production-ready web
            applications using the{' '}
            <span className="text-accent-cyan font-semibold">MERN stack</span> and{' '}
            <span className="text-accent-cyan font-semibold">PostgreSQL</span>.
          </p>
          <p className="text-sm leading-[1.8] text-text-muted">
            Skilled in designing RESTful APIs, implementing real-time features with
            WebSockets, and managing full development lifecycles — from backend
            architecture and database design to responsive frontend deployment.
            Passionate about writing clean, maintainable code and delivering impactful
            digital products.
          </p>
        </div>
        <div
          ref={cardsRef}
          className={`flex flex-col gap-3 opacity-0 ${cardsVisible ? 'animate-fade-in-right' : ''}`}
        >
          {aboutInfoCards.map((card) => (
            <InfoCard
              key={card.label}
              icon={card.icon}
              label={card.label}
              value={card.value}
            />
          ))}
        </div>
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/about&gt;
      </span>
    </section>
  );
}
