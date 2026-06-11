import { useState, useEffect, useRef } from 'react';
import { useInView } from '../hooks/useInView';

interface Milestone {
  title: string;
  description: string;
  status: 'complete' | 'in-progress' | 'upcoming';
}

interface Phase {
  number: string;
  name: string;
  tagline: string;
  accent: string;
  milestones: Milestone[];
}

const phases: Phase[] = [
  {
    number: '01',
    name: 'Foundation',
    tagline: 'Building the core infrastructure for talent discovery',
    accent: '#38A169',
    milestones: [
      { title: 'Player Profile System', description: 'Comprehensive digital profiles with stats, video, and verification badges for every registered player.', status: 'complete' },
      { title: 'Video Upload Platform', description: 'High-performance video hosting with match footage organization, clip tagging, and scout sharing.', status: 'complete' },
      { title: 'Scout Search & Discovery', description: 'Advanced search and filtering tools for scouts to find talent by position, age, country, and performance metrics.', status: 'complete' },
      { title: 'Verification System', description: 'Multi-tier identity and stats verification process to ensure data integrity and scout confidence.', status: 'in-progress' },
    ],
  },
  {
    number: '02',
    name: 'Growth',
    tagline: 'Expanding tools for institutions and deeper engagement',
    accent: '#3182CE',
    milestones: [
      { title: 'Academy Management Portal', description: 'Dashboard for academies to manage rosters, track player development, and showcase talent to external scouts.', status: 'in-progress' },
      { title: 'Club Recruitment Dashboard', description: 'Professional-grade recruitment pipeline with candidate tracking, comparison tools, and team analytics.', status: 'in-progress' },
      { title: 'Trial Management System', description: 'End-to-end trial organization — from invitation to evaluation to offer management.', status: 'in-progress' },
      { title: 'Agent Tools & Pipeline', description: 'Portfolio management, contract tracking, and communication tools for player representatives.', status: 'in-progress' },
    ],
  },
  {
    number: '03',
    name: 'Intelligence',
    tagline: 'AI-powered insights that transform decision-making',
    accent: '#805AD5',
    milestones: [
      { title: 'AI Search & Matching', description: 'Intelligent talent discovery that learns scout preferences and surfaces hidden gems automatically.', status: 'upcoming' },
      { title: 'AI Scouting Reports', description: 'Automated comprehensive reports with video analysis, statistical benchmarking, and development projections.', status: 'upcoming' },
      { title: 'Analytics Engine', description: 'Deep analytics on player trends, market movements, and predictive performance modeling.', status: 'upcoming' },
      { title: 'Performance Prediction', description: 'Machine learning models that forecast player trajectory based on multi-factor analysis.', status: 'upcoming' },
    ],
  },
  {
    number: '04',
    name: 'Scale',
    tagline: 'Going global with mobile and international partnerships',
    accent: '#D4AF37',
    milestones: [
      { title: 'Native Mobile Applications', description: 'iOS and Android apps for on-the-go scouting, player updates, and real-time notifications.', status: 'upcoming' },
      { title: 'International Partnerships', description: 'Direct integrations with European, Asian, and Middle Eastern clubs and scouting networks.', status: 'upcoming' },
      { title: 'Global Recruitment Network', description: 'A worldwide talent marketplace connecting African players with opportunities across every continent.', status: 'upcoming' },
      { title: 'Data Infrastructure API', description: 'Open API for third-party developers, clubs, and federations to build on our talent data layer.', status: 'upcoming' },
    ],
  },
];

function getStatusIcon(status: Milestone['status']) {
  switch (status) {
    case 'complete':
      return <span className="w-2 h-2 rounded-full bg-[#38A169]" />;
    case 'in-progress':
      return <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />;
    case 'upcoming':
      return <span className="w-2 h-2 rounded-full bg-[#14213D]/20" />;
  }
}

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: headerRef, isInView: headerInView } = useInView();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Calculate progress through the section
      const scrolled = viewportHeight - rect.top;
      const totalScrollable = sectionHeight + viewportHeight * 0.5;
      const newProgress = Math.max(0, Math.min(100, (scrolled / totalScrollable) * 100));
      setProgress(newProgress);

      // Determine active phase based on scroll
      const phaseElements = section.querySelectorAll('[data-phase]');
      phaseElements.forEach((el, index) => {
        const elRect = el.getBoundingClientRect();
        if (elRect.top < viewportHeight * 0.5) {
          setActivePhase(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="roadmap" ref={sectionRef} className="bg-[#F7F5F0] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            OUR ROADMAP
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] ${headerInView ? 'visible' : ''}`}>
            Building Africa&apos;s Football Future, Phase by Phase
          </h2>
          <p className={`anim-fade-up font-['Inter'] text-base lg:text-lg text-[#14213D]/70 max-w-[720px] mx-auto mt-4 mb-16 ${headerInView ? 'visible stagger-1' : ''}`}>
            Our development follows a deliberate four-phase strategy — from foundational infrastructure to intelligent scaling. Each phase builds upon the last, creating compounding value for every stakeholder in the ecosystem.
          </p>
        </div>

        {/* Mobile: Horizontal tabs */}
        <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-8 -mx-2 px-2">
          {phases.map((phase, i) => (
            <button
              key={phase.number}
              onClick={() => setActivePhase(i)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-lg font-['Poppins'] font-bold text-sm transition-all duration-300 ${
                activePhase === i
                  ? 'bg-[#14213D] text-white'
                  : 'bg-white text-[#14213D]/50'
              }`}
            >
              {phase.name}
            </button>
          ))}
        </div>

        <div className="flex gap-10">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-1/4">
            <div className="sticky top-[120px] self-start">
              {phases.map((phase, i) => (
                <div
                  key={phase.number}
                  className={`flex items-center gap-4 py-5 border-b border-[#14213D]/10 transition-all duration-300 cursor-pointer ${
                    activePhase === i
                      ? 'border-l-4 border-l-[#38A169] pl-4 -ml-5'
                      : ''
                  }`}
                  onClick={() => {
                    const el = document.querySelector(`[data-phase="${i}"]`);
                    if (el) {
                      const offset = 120;
                      const top = el.getBoundingClientRect().top + window.scrollY - offset;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }}
                >
                  <span className={`font-['Inter'] font-semibold text-sm transition-colors duration-300 ${activePhase === i ? 'text-[#38A169]' : 'text-[#14213D]/40'}`}>
                    {phase.number}
                  </span>
                  <span className={`font-['Poppins'] font-bold text-lg transition-colors duration-300 ${activePhase === i ? 'text-[#14213D]' : 'text-[#14213D]/40'}`}>
                    {phase.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="w-full lg:w-3/4 relative">
            {/* Progress Bar (desktop only) */}
            <div className="hidden lg:block absolute right-0 top-0 w-1 h-full bg-[#14213D]/10 rounded-full">
              <div
                className="w-full bg-[#38A169] rounded-full transition-all duration-100"
                style={{ height: `${progress}%` }}
              />
            </div>

            <div className="lg:pr-6">
              {phases.map((phase, phaseIndex) => (
                <div key={phase.number} data-phase={phaseIndex} className="mb-16 last:mb-0">
                  {/* Mobile: only show active phase */}
                  <div className={`${phaseIndex !== activePhase ? 'hidden lg:block' : ''}`}>
                    <div className="mb-8">
                      <h3 className="font-['Poppins'] font-extrabold text-2xl lg:text-3xl text-[#14213D]">
                        <span className="text-[#14213D]/40 mr-3">{phase.number}</span>
                        {phase.name}
                      </h3>
                      <p className="font-['Inter'] text-base text-[#14213D]/60 mt-2">{phase.tagline}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {phase.milestones.map((milestone, i) => (
                        <MilestoneCard
                          key={milestone.title}
                          {...milestone}
                          accent={phase.accent}
                          delay={i * 0.08}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MilestoneCard({
  title, description, status, accent, delay,
}: Milestone & { accent: string; delay: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up bg-white rounded-xl p-6 lg:p-7 shadow-[0_2px_12px_rgba(20,33,61,0.06)] card-hover ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s`, borderLeft: `4px solid ${accent}` }}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-['Poppins'] font-bold text-base text-[#14213D]">{title}</h4>
        {getStatusIcon(status)}
      </div>
      <p className="font-['Inter'] text-sm text-[#14213D]/65 leading-relaxed">{description}</p>
    </div>
  );
}
