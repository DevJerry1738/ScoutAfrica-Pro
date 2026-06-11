import { useInView } from '../hooks/useInView';
import { useCounter } from '../hooks/useCounter';

interface StatBlockProps {
  target: number;
  suffix: string;
  label: string;
  description: string;
  decimals?: number;
  prefix?: string;
  delay: number;
}

function StatBlock({ target, suffix, label, description, decimals = 0, prefix = '', delay }: StatBlockProps) {
  const { ref, isInView } = useInView();
  const { formatted } = useCounter({
    end: target,
    isInView,
    duration: 2000,
    decimals,
    prefix,
    suffix,
  });

  return (
    <div
      ref={ref}
      className={`text-center anim-fade-up ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="font-['Inter'] font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#14213D]">
        {formatted}
      </div>
      <div className="font-['Poppins'] font-bold text-base lg:text-lg text-[#14213D] mt-2">
        {label}
      </div>
      <p className="font-['Inter'] text-sm text-[#14213D]/50 mt-1 max-w-[220px] mx-auto">
        {description}
      </p>
    </div>
  );
}

export default function Statistics() {
  const { ref: titleRef, isInView: titleInView } = useInView();

  const stats = [
    { target: 1.4, suffix: 'B+', label: 'Young Population', description: 'Under 25, the world\'s youngest and fastest-growing talent pool', decimals: 1 },
    { target: 54, suffix: '', label: 'African Nations', description: 'A vast, diverse landscape of football talent waiting to be discovered' },
    { target: 12000, suffix: '+', label: 'Football Academies', description: 'Grassroots institutions producing world-class players every year' },
    { target: 6.5, suffix: '', label: 'Global Transfer Market', description: 'African players represent the fastest-growing segment in world football', decimals: 1, prefix: '$' },
  ];

  return (
    <section id="vision" className="bg-[#F5F5F5] py-20 lg:py-24 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={titleRef}>
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${titleInView ? 'visible' : ''}`}>
            THE OPPORTUNITY
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] mb-16 ${titleInView ? 'visible' : ''}`}>
            A Continent of Untapped Potential
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {stats.map((stat, i) => (
            <StatBlock
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
              decimals={stat.decimals}
              prefix={stat.prefix}
              delay={0.15 * i + 0.3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
