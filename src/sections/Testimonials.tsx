import { useInView } from '../hooks/useInView';

const testimonials = [
  {
    quote: "In fifteen years of scouting across West Africa, I've never seen a platform that understands the nuances of local talent ecosystems like ScoutAfrica. The verification system alone will save clubs millions in failed trials.",
    name: 'Marcus Weber',
    title: 'Head of Recruitment, Bundesliga Club',
    avatar: '/images/testimonial-avatar-1.jpg',
  },
  {
    quote: "As an academy director in Nairobi, we've always struggled with visibility. ScoutAfrica puts our players in front of European scouts who would never have found us otherwise. This is the infrastructure African football has been waiting for.",
    name: 'Dr. Amina Okafor',
    title: 'Director, Nairobi Elite Football Academy',
    avatar: '/images/testimonial-avatar-2.jpg',
  },
];

export default function Testimonials() {
  const { ref: headerRef, isInView: headerInView } = useInView();

  return (
    <section className="bg-[#F5F5F5] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            VOICES FROM THE FIELD
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] mb-14 ${headerInView ? 'visible' : ''}`}>
            What Industry Leaders Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} {...t} delay={0.3 + i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  quote, name, title, avatar, delay,
}: {
  quote: string; name: string; title: string; avatar: string; delay: number;
}) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up bg-white rounded-2xl p-10 lg:p-12 shadow-[0_4px_24px_rgba(20,33,61,0.08)] relative ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <span className="absolute -top-2 left-8 font-['Poppins'] font-extrabold text-6xl lg:text-7xl text-[#38A169]/20 select-none">
        &ldquo;
      </span>
      <p className="font-['Inter'] text-base lg:text-lg text-[#14213D] leading-relaxed italic relative z-10 pt-4">
        {quote}
      </p>
      <div className="flex items-center gap-4 mt-8">
        <img
          src={avatar}
          alt={name}
          className="w-14 h-14 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <div className="font-['Poppins'] font-bold text-base text-[#14213D]">{name}</div>
          <div className="font-['Inter'] text-sm text-[#14213D]/60">{title}</div>
        </div>
      </div>
    </div>
  );
}
