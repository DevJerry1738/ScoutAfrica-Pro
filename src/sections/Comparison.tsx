import { useInView } from '../hooks/useInView';

const traditionalItems = [
  'Relies on personal networks and chance encounters',
  'Months-long recruitment cycles',
  'Unverified player data and inflated claims',
  'No centralized database or search capability',
  'Expensive travel for in-person assessments',
];

const platformItems = [
  'AI-powered discovery across all 54 African nations',
  'Faster discovery — weeks instead of months',
  'Verified profiles with multi-tier data validation',
  'Centralized, searchable talent database',
  'Remote video assessment before in-person trials',
];

export default function Comparison() {
  const { ref: headerRef, isInView: headerInView } = useInView();
  const { ref: compRef, isInView: compInView } = useInView();

  return (
    <section className="bg-[#F5F5F5] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            THE DIFFERENCE
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] mb-16 ${headerInView ? 'visible' : ''}`}>
            Traditional Scouting vs. ScoutAfrica
          </h2>
        </div>

        <div
          ref={compRef}
          className={`anim-fade-up flex flex-col lg:flex-row items-stretch gap-0 relative ${compInView ? 'visible' : ''}`}
        >
          {/* Traditional Column */}
          <div className="flex-1 lg:flex-[42%] bg-[#14213D]/[0.04] rounded-2xl p-8 lg:p-10 border border-[#14213D]/8">
            <div className="flex items-center gap-3 mb-8">
              <i className="bi bi-x-circle text-2xl text-[#E53E3E]" />
              <h3 className="font-['Poppins'] font-bold text-xl lg:text-[22px] text-[#14213D]/50">Traditional Scouting</h3>
            </div>
            <div className="space-y-5">
              {traditionalItems.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <i className="bi bi-x-lg text-sm text-[#E53E3E] mt-1 flex-shrink-0" />
                  <span className="font-['Inter'] text-[15px] text-[#14213D]/50 line-through">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* VS Badge */}
          <div className="flex lg:flex-[16%] items-center justify-center py-6 lg:py-0 relative z-10">
            <div
              className={`w-16 h-16 rounded-full bg-[#14213D] text-[#D4AF37] font-['Poppins'] font-extrabold text-xl flex items-center justify-center shadow-[0_4px_16px_rgba(20,33,61,0.2)] ${
                compInView ? 'animate-[scaleIn_0.5s_cubic-bezier(0.68,-0.15,0.265,1.15)_0.4s_both]' : 'opacity-0'
              }`}
            >
              VS
            </div>
          </div>

          {/* Platform Column */}
          <div className="flex-1 lg:flex-[42%] bg-[#14213D] rounded-2xl p-8 lg:p-10 shadow-[0_8px_32px_rgba(20,33,61,0.2)]">
            <div className="flex items-center gap-3 mb-8">
              <i className="bi bi-check-circle text-2xl text-[#38A169]" />
              <h3 className="font-['Poppins'] font-bold text-xl lg:text-[22px] text-white">ScoutAfrica Platform</h3>
            </div>
            <div className="space-y-5">
              {platformItems.map((item, i) => (
                <div
                  key={item}
                  className={`flex items-start gap-3 anim-fade-up ${compInView ? 'visible' : ''}`}
                  style={{ transitionDelay: `${0.5 + i * 0.08}s` }}
                >
                  <i className="bi bi-check-lg text-sm text-[#38A169] mt-1 flex-shrink-0" />
                  <span className="font-['Inter'] text-[15px] text-white/90">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/15">
              <p className="font-['Inter'] font-semibold text-sm text-[#D4AF37]">
                Join 500+ scouts already on the waitlist
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
