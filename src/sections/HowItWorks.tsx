import { useInView } from '../hooks/useInView';

const steps = [
  { number: '1', title: 'Register', description: 'Create your free account as a player, scout, club, or academy in under two minutes.' },
  { number: '2', title: 'Build Profile', description: 'Complete your digital football identity with stats, achievements, and background.' },
  { number: '3', title: 'Upload Videos', description: 'Share match footage and training clips to showcase your abilities to decision-makers.' },
  { number: '4', title: 'Get Verified', description: 'Our verification team confirms your identity, stats, and eligibility for maximum trust.' },
  { number: '5', title: 'Get Discovered', description: 'AI-powered matching connects you with scouts, clubs, and opportunities aligned to your profile.' },
  { number: '6', title: 'Secure Opportunities', description: 'Receive trial invitations, contract offers, and partnership proposals through the platform.' },
];

export default function HowItWorks() {
  const { ref: headerRef, isInView: headerInView } = useInView();

  return (
    <section className="bg-[#F7F5F0] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            HOW IT WORKS
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] mb-16 ${headerInView ? 'visible' : ''}`}>
            From Pitch to Professional in Six Steps
          </h2>
        </div>

        {/* Desktop: Horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-7 left-[calc(100%/12)] right-[calc(100%/12)] h-0.5 bg-gradient-to-r from-[#38A169] to-[#D4AF37]" />

            <div className="grid grid-cols-6 gap-6">
              {steps.map((step, i) => (
                <StepItem key={step.number} {...step} delay={0.3 + i * 0.12} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="lg:hidden">
          <div className="relative pl-16 space-y-12">
            {/* Vertical line */}
            <div className="absolute left-7 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#38A169] to-[#D4AF37]" />

            {steps.map((step, i) => (
              <MobileStepItem key={step.number} {...step} delay={0.3 + i * 0.12} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepItem({ number, title, description, delay }: { number: string; title: string; description: string; delay: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up text-center relative ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="w-14 h-14 rounded-full bg-[#14213D] text-white font-['Poppins'] font-bold text-xl flex items-center justify-center mx-auto border-[3px] border-[#F7F5F0] relative z-10">
        {number}
      </div>
      <h3 className="font-['Poppins'] font-bold text-lg text-[#14213D] mt-5">{title}</h3>
      <p className="font-['Inter'] text-sm text-[#14213D]/65 mt-2 max-w-[180px] mx-auto">{description}</p>
    </div>
  );
}

function MobileStepItem({ number, title, description, delay }: { number: string; title: string; description: string; delay: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up relative ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="absolute -left-9 top-0 w-14 h-14 rounded-full bg-[#14213D] text-white font-['Poppins'] font-bold text-xl flex items-center justify-center border-[3px] border-[#F7F5F0] z-10">
        {number}
      </div>
      <h3 className="font-['Poppins'] font-bold text-lg text-[#14213D]">{title}</h3>
      <p className="font-['Inter'] text-sm text-[#14213D]/65 mt-2">{description}</p>
    </div>
  );
}
