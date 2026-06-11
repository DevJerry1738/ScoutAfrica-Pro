import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const headline = headlineRef.current;
    const card = cardRef.current;
    const trust = trustRef.current;
    if (!section || !video || !headline || !card || !trust) return;

    const ctx = gsap.context(() => {
      // Parallax on scroll
      gsap.to(video, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(headline, {
        yPercent: 15,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(card, {
        yPercent: 50,
        rotation: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(trust, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: '20% top',
          end: '60% top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] overflow-hidden flex items-center"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(180deg, rgba(20,33,61,0.7) 0%, rgba(20,33,61,0.85) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] w-full max-w-[1280px] mx-auto px-6 lg:px-12 pt-24 pb-32">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Text Block */}
          <div ref={headlineRef} className="max-w-[680px]">
            <p className="hero-tagline font-['Inter'] font-semibold text-sm uppercase tracking-[0.12em] text-[#D4AF37] mb-6">
              Africa&apos;s Football Intelligence Platform
            </p>

            <h1 className="hero-headline font-['Poppins'] font-extrabold text-4xl sm:text-5xl lg:text-7xl text-white leading-[1.05] max-w-[640px]">
              Discovering Africa&apos;s Next Football Legends
            </h1>

            <p className="hero-subheadline font-['Inter'] text-base lg:text-lg text-white/80 leading-relaxed max-w-[520px] mt-6">
              Connecting players, scouts, clubs, academies, and agents through one intelligent football ecosystem. From grassroots pitches to professional stadiums — we see the talent others miss.
            </p>

            <div className="hero-cta flex flex-wrap gap-4 mt-10">
              <a
                href="#waitlist"
                onClick={(e) => handleNavClick(e, '#waitlist')}
                className="inline-flex items-center px-9 py-4 bg-[#38A169] text-white font-['Inter'] font-semibold text-base rounded-lg hover:bg-[#2D8A55] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(56,161,105,0.3)] hover:shadow-[0_8px_24px_rgba(56,161,105,0.4)]"
              >
                Join Waitlist
              </a>
              <a
                href="#roadmap"
                onClick={(e) => handleNavClick(e, '#roadmap')}
                className="inline-flex items-center px-9 py-4 bg-white/12 border border-white/25 text-white font-['Inter'] font-semibold text-base rounded-lg hover:bg-white/20 hover:border-white transition-all duration-300"
              >
                View Roadmap
              </a>
            </div>
          </div>

          {/* Floating Data Card */}
          <div
            ref={cardRef}
            className="hero-data-card hidden lg:block relative"
            style={{ perspective: '1000px' }}
          >
            <div className="hero-data-card-inner">
              <img
                src="/images/hero-data-card.png"
                alt="Player analytics dashboard card"
                className="w-[320px] h-auto rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div
        ref={trustRef}
        className="hero-trust-bar absolute bottom-0 left-0 right-0 z-[2] border-t border-white/10 bg-white/6 backdrop-blur-lg"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0">
            {[
              { icon: 'globe', text: '54 African Countries' },
              { icon: 'people', text: 'Millions of Talented Players' },
              { icon: 'building', text: 'Thousands of Academies' },
              { icon: 'broadcast-pin', text: 'Global Scout Network' },
            ].map((item) => (
              <div key={item.icon} className="flex items-center gap-3">
                <i className={`bi bi-${item.icon} text-[#D4AF37] text-lg`} />
                <span className="font-['Inter'] text-sm text-white/70">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
