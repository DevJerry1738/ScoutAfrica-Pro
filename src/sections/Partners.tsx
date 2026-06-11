import { useInView } from '../hooks/useInView';

const partners = [
  { name: 'African Football Federation', logo: '/images/partnership-federation.png' },
  { name: 'Eastleigh Academy', logo: '/images/partnership-academy.png' },
  { name: 'DataSports', logo: '/images/partnership-tech.png' },
  { name: 'United FC', logo: '/images/partnership-club.png' },
  { name: 'AfroSport', logo: '/images/partnership-media.png' },
];

export default function Partners() {
  const { ref: labelRef, isInView: labelInView } = useInView();
  const { ref: gridRef, isInView: gridInView } = useInView();

  return (
    <section id="partners" className="bg-[#F7F5F0] py-16 lg:py-20 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <p
          ref={labelRef}
          className={`anim-fade-in text-center font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#14213D]/50 mb-10 ${labelInView ? 'visible' : ''}`}
        >
          TRUSTED BY
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 items-center"
        >
          {partners.map((partner, i) => (
            <div
              key={partner.name}
              className={`anim-fade-in flex items-center justify-center ${gridInView ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.2 + i * 0.1}s` }}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="partner-logo max-w-[120px] lg:max-w-[160px] h-auto max-h-12 object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
