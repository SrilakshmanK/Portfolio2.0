import { navigation } from '../../data/navigation';
import { socialLinks } from '../../data/contact';

export default function Sidebar({ activeSection, isExpanded, onToggle }) {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-bg-sidebar border-r border-border-base z-[100] transition-all duration-300 overflow-hidden max-md:w-full max-md:h-auto max-md:bottom-0 max-md:top-auto max-md:border-r-0 max-md:border-t max-md:border-border-base max-md:bg-[rgba(12,12,12,0.95)] max-md:backdrop-blur-[20px] ${
        isExpanded ? 'w-sidebar-expanded' : 'w-sidebar'
      }`}
    >
      <div
        className={`flex flex-col h-full py-5 max-md:flex-row max-md:px-4 max-md:py-2 max-md:items-center max-md:overflow-x-auto ${
          isExpanded ? 'items-start' : 'items-center'
        }`}
      >
        {/* Toggle Button */}
        <button
          className={`hidden md:flex items-center justify-center w-9 h-9 bg-transparent border border-border-base rounded-lg text-text-muted cursor-pointer mb-6 transition-all duration-200 hover:border-border-hover hover:text-text-primary ${
            isExpanded ? 'ml-5' : ''
          }`}
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
        </button>

        {/* Logo — only show when expanded */}
        <div
          className={`font-logo font-bold tracking-[2px] text-text-primary whitespace-nowrap overflow-hidden transition-all duration-300 hidden md:block ${
            isExpanded ? 'text-[11px] px-5 mb-8 max-h-8 opacity-100' : 'text-[9px] px-0 mb-0 max-h-0 opacity-0'
          }`}
        >
          <span>SRILAKSHMANK</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 w-full flex-1 px-3 max-md:flex-row max-md:gap-0 max-md:px-0 max-md:justify-around max-md:w-full">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              data-section={item.id}
              className={`flex items-center gap-3 rounded-lg text-[13px] font-medium transition-all duration-200 relative whitespace-nowrap max-md:flex-col max-md:gap-1 max-md:px-3 max-md:py-2 max-md:text-[10px] ${
                isExpanded ? 'px-3.5 py-2.5' : 'px-0 py-2.5 justify-center'
              } ${
                activeSection === item.id
                  ? 'text-text-primary'
                  : 'text-text-muted hover:text-text-primary hover:bg-white/[0.06]'
              }`}
            >
              <span className="min-w-[18px] flex items-center justify-center">{item.icon}</span>
              <span
                className={`transition-all duration-300 max-md:opacity-100 max-md:text-[9px] ${
                  isExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0 overflow-hidden md:hidden'
                }`}
              >
                {item.label}
              </span>
              {isExpanded && (
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-accent-green ml-auto transition-opacity duration-200 max-md:hidden ${
                    activeSection === item.id ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
            </a>
          ))}
        </nav>

        <a
          href="/Myresume.pdf"
          download
          className={`hidden md:flex items-center border border-border-base text-text-secondary text-[13px] font-medium transition-all duration-200 whitespace-nowrap cursor-pointer bg-transparent hover:border-border-hover hover:text-text-primary hover:bg-white/[0.06] ${
            isExpanded 
              ? 'mx-3 my-4 px-3.5 py-2.5 rounded-[10px] gap-2 w-[calc(100%-24px)]' 
              : 'w-9 h-9 my-4 justify-center rounded-lg'
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span
            className={`transition-all duration-300 ${
              isExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0 overflow-hidden hidden'
            }`}
          >
            Resume
          </span>
          {isExpanded && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-auto"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          )}
        </a>

        {/* Social Links — only show when expanded */}
        {isExpanded && (
          <div className="hidden md:flex gap-3 pt-4 px-3 border-t border-border-base w-[calc(100%-24px)] mx-3 justify-center">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.id !== 'email' ? '_blank' : undefined}
                rel={link.id !== 'email' ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                className="flex items-center justify-center w-8 h-8 rounded-md text-text-muted transition-all duration-200 hover:text-text-primary hover:bg-white/[0.06]"
              >
                {link.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
