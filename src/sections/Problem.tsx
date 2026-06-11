import { useInView } from '../hooks/useInView';

const problems = [
  {
    icon: 'eye-slash',
    title: 'Invisible Talent',
    description: 'Millions of gifted players never get seen by the right people. Geography, poverty, and lack of connections keep extraordinary athletes in the shadows.',
    accent: '#E53E3E',
    className: 'problem-card-red',
  },
  {
    icon: 'diagram-3',
    title: 'Data Fragmentation',
    description: 'Player information scattered across notebooks, WhatsApp messages, and incompatible systems. No centralized database exists for African football talent.',
    accent: '#D69E2E',
    className: 'problem-card-amber',
  },
  {
    icon: 'compass',
    title: 'Outdated Scouting',
    description: 'Scouts still rely on word-of-mouth and chance encounters. The process is slow, expensive, and misses 90% of potential candidates.',
    accent: '#3182CE',
    className: 'problem-card-blue',
  },
  {
    icon: 'building',
    title: 'Academy Isolation',
    description: 'Thousands of academies operate in silos with no visibility into broader opportunities, partnerships, or player pathways.',
    accent: '#805AD5',
    className: 'problem-card-purple',
  },
  {
    icon: 'wallet2',
    title: 'Financial Barriers',
    description: 'Promising careers end before they begin due to lack of funding for trials, travel, documentation, and professional representation.',
    accent: '#38A169',
    className: 'problem-card-green',
  },
];

export default function Problem() {
  const { ref: headerRef, isInView: headerInView } = useInView();

  return (
    <section className="bg-[#F7F5F0] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef}>
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            THE CHALLENGE
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] max-w-[600px] ${headerInView ? 'visible' : ''}`}>
            Why African Talent Remains Hidden
          </h2>
          <p className={`anim-fade-up font-['Inter'] text-base lg:text-lg text-[#14213D]/70 max-w-[640px] mt-4 mb-14 ${headerInView ? 'visible stagger-1' : ''}`}>
            Despite producing some of the world&apos;s greatest footballers, Africa&apos;s talent pipeline remains fractured, opaque, and under-invested. These are the barriers we are dismantling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {problems.map((problem, i) => (
            <ProblemCard key={problem.title} {...problem} delay={0.3 + i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemCard({
  icon,
  title,
  description,
  accent,
  className,
  delay,
}: {
  icon: string;
  title: string;
  description: string;
  accent: string;
  className: string;
  delay: number;
}) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up bg-[#14213D] rounded-xl p-7 lg:p-8 border-l-4 shadow-[0_4px_16px_rgba(20,33,61,0.1)] card-hover ${className} ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s`, borderLeftColor: accent }}
    >
      <i className={`bi bi-${icon} text-2xl mb-4 block`} style={{ color: accent }} />
      <h3 className="font-['Poppins'] font-bold text-lg text-white mb-3">{title}</h3>
      <p className="font-['Inter'] text-sm text-white/70 leading-relaxed">{description}</p>
    </div>
  );
}
