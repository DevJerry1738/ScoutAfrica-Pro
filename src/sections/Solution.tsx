import { useInView } from '../hooks/useInView';

const features = [
  { icon: 'person', title: 'Players', description: 'Create verified profiles, upload match videos, track performance metrics, and get discovered by scouts and clubs across the continent and beyond.' },
  { icon: 'search', title: 'Scouts', description: 'Access the most comprehensive database of African talent. Use AI-powered search, detailed analytics, and verified player data to make informed decisions.' },
  { icon: 'shield', title: 'Clubs', description: 'Streamline recruitment with data-driven insights. Compare players, track prospects, and build pipelines with confidence using our analytics dashboard.' },
  { icon: 'building', title: 'Academies', description: 'Showcase your players to a global audience. Manage rosters, track development, and connect with partner clubs and investment opportunities.' },
  { icon: 'briefcase', title: 'Agents', description: 'Manage your client portfolio with professional tools. Track contract opportunities, monitor player development, and streamline communications.' },
  { icon: 'calendar-event', title: 'Tournament Organizers', description: 'Promote competitions, register teams, and attract talent scouts. Turn every tournament into a talent discovery opportunity.' },
];

export default function Solution() {
  const { ref: headerRef, isInView: headerInView } = useInView();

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
    <section className="bg-[#F7F5F0] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            THE SOLUTION
          </p>
          <h2 className={`font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-[56px] text-[#14213D] ${headerInView ? 'visible' : ''}`}>
            <span className="anim-fade-up inline-block">One </span>
            <span className="anim-fade-up inline-block section-underline" style={{ transitionDelay: '0.2s' }}>
              Platform.
            </span>
            <span className="anim-fade-up inline-block" style={{ transitionDelay: '0.3s' }}> Every Stakeholder.</span>
          </h2>
          <p className={`anim-fade-up font-['Inter'] text-base lg:text-lg text-[#14213D]/70 max-w-[720px] mx-auto mt-6 ${headerInView ? 'visible stagger-2' : ''}`}>
            ScoutAfrica is the intelligent infrastructure that connects every corner of the African football ecosystem. Players get discovered. Scouts find verified talent. Clubs access analytics. Academies gain visibility. Agents manage pipelines. Tournament organizers unlock new opportunities.
          </p>
          <a
            href="#platform"
            onClick={(e) => handleNavClick(e, '#platform')}
            className={`anim-fade-up inline-flex items-center px-9 py-4 bg-[#38A169] text-white font-['Inter'] font-semibold text-base rounded-lg hover:bg-[#2D8A55] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(56,161,105,0.3)] mt-10 mb-16 ${headerInView ? 'visible stagger-3' : ''}`}
          >
            Explore the Platform
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} delay={0.4 + i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: string; title: string; description: string; delay: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up bg-white rounded-2xl p-8 lg:p-10 shadow-[0_4px_24px_rgba(20,33,61,0.08)] text-center card-hover ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="w-14 h-14 rounded-full bg-[#38A169]/10 flex items-center justify-center mx-auto mb-6">
        <i className={`bi bi-${icon} text-[#38A169] text-xl`} />
      </div>
      <h3 className="font-['Poppins'] font-bold text-xl lg:text-[22px] text-[#14213D] mb-3">{title}</h3>
      <p className="font-['Inter'] text-[15px] text-[#14213D]/65 leading-relaxed">{description}</p>
    </div>
  );
}
