import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Vision', href: '#vision' },
  { label: 'Platform', href: '#platform' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Features', href: '#features' },
  { label: 'Partners', href: '#partners' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ease-smooth ${
          scrolled
            ? 'bg-white/96 backdrop-blur-xl shadow-sm border-b border-[#14213D]/8'
            : 'bg-transparent'
        }`}
        style={{ transitionDuration: '400ms' }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5"
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M16 2L4 9V23L16 30L28 23V9L16 2Z"
                stroke={scrolled ? '#14213D' : '#FFFFFF'}
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M16 8L10 11.5V18.5L16 22L22 18.5V11.5L16 8Z"
                stroke={scrolled ? '#38A169' : '#38A169'}
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="16" cy="15" r="2" fill={scrolled ? '#38A169' : '#38A169'} />
            </svg>
            <span
              className={`font-['Poppins'] font-bold text-xl transition-colors duration-400 ${
                scrolled ? 'text-[#14213D]' : 'text-white'
              }`}
            >
              ScoutAfrica
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`nav-link font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#14213D] hover:text-[#38A169]'
                    : 'text-white/90 hover:text-[#38A169]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#waitlist"
            onClick={(e) => handleNavClick(e, '#waitlist')}
            className="hidden lg:inline-flex items-center px-7 py-3 bg-[#38A169] text-white font-['Inter'] font-semibold text-sm rounded-lg hover:bg-[#2D8A55] transition-all duration-300 hover:scale-[1.02] shadow-[0_4px_16px_rgba(56,161,105,0.3)]"
          >
            Join Waitlist
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke={scrolled ? '#14213D' : '#FFFFFF'}
              strokeWidth="2"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#waitlist"
          onClick={(e) => handleNavClick(e, '#waitlist')}
          className="mt-4 px-8 py-4 bg-[#38A169] text-white font-['Inter'] font-semibold text-lg rounded-lg"
        >
          Join Waitlist
        </a>
      </div>
    </>
  );
}
