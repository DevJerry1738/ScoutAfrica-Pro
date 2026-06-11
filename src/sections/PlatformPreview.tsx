import { useInView } from '../hooks/useInView';

const players = [
  { image: '/images/player-profile-card-1.jpg', name: 'Daniel Ochieng', position: 'STRIKER', country: '🇰🇪', countryName: 'Kenya', age: 19, score: 91.2 },
  { image: '/images/player-profile-card-2.jpg', name: 'Kwame Asante', position: 'MIDFIELDER', country: '🇬🇭', countryName: 'Ghana', age: 17, score: 94.7 },
  { image: '/images/player-profile-card-3.jpg', name: 'Youssef El-Amrani', position: 'GOALKEEPER', country: '🇲🇦', countryName: 'Morocco', age: 20, score: 89.5 },
];

export default function PlatformPreview() {
  const { ref: headerRef, isInView: headerInView } = useInView();

  return (
    <section id="platform" className="bg-[#14213D] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#D4AF37] mb-4 ${headerInView ? 'visible' : ''}`}>
            PLATFORM PREVIEW
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white ${headerInView ? 'visible' : ''}`}>
            See the Game Differently
          </h2>
          <p className={`anim-fade-up font-['Inter'] text-base lg:text-lg text-white/70 max-w-[600px] mx-auto mt-4 mb-14 ${headerInView ? 'visible stagger-1' : ''}`}>
            A professional-grade dashboard built for football decision-makers. Player discovery, analytics pipelines, AI insights — all in one unified interface.
          </p>
        </div>

        {/* Dashboard Mockup */}
        <DashboardMockup />

        {/* Player Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-16">
          {players.map((player, i) => (
            <PlayerCard key={player.name} {...player} delay={0.5 + i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-in max-w-[1100px] mx-auto ${isInView ? 'visible' : ''}`}
      style={{ perspective: '1200px' }}
    >
      <div
        className="rounded-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.5)] transition-transform duration-400 hover:rotate-x-0"
        style={{ transform: 'rotateX(2deg)' }}
      >
        <img
          src="/images/platform-dashboard-preview.jpg"
          alt="ScoutAfrica analytics dashboard"
          className="w-full h-auto"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function PlayerCard({
  image, name, position, country, countryName, age, score, delay,
}: {
  image: string; name: string; position: string; country: string; countryName: string; age: number; score: number; delay: number;
}) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up rounded-2xl overflow-hidden bg-white/[0.06] border border-white/[0.12] card-hover transition-all duration-300 hover:border-[#D4AF37]/50 ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="relative h-60 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/90 via-transparent to-transparent" />
      </div>
      <div className="p-5 lg:p-6">
        <h3 className="font-['Poppins'] font-bold text-lg text-white">{name}</h3>
        <div className="flex items-center gap-3 mt-2">
          <span className="px-2.5 py-1 rounded bg-[#38A169]/20 text-[#38A169] text-xs font-['Inter'] font-semibold uppercase">
            {position}
          </span>
          <span className="text-white/60 text-sm font-['Inter']" title={countryName}>{country}</span>
          <span className="text-white/60 text-sm font-['Inter']">Age {age}</span>
        </div>
        <div className="mt-3">
          <span className="font-['Inter'] font-semibold text-[10px] uppercase tracking-wider text-white/50">SCOUTING INDEX</span>
          <div className="font-['Inter'] font-semibold text-2xl text-[#D4AF37]">{score}</div>
        </div>
      </div>
    </div>
  );
}
