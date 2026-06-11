import { useInView } from '../hooks/useInView';

const aiFeatures = [
  { icon: 'robot', title: 'AI Scout Assistant', description: 'An intelligent assistant that helps scouts filter, rank, and shortlist candidates based on custom criteria and historical success patterns.' },
  { icon: 'graph-up-arrow', title: 'AI Player Analysis', description: 'Computer vision technology that analyzes match footage to extract performance metrics, playing style classifications, and development trajectories.' },
  { icon: 'funnel', title: 'AI Recruitment Engine', description: 'Smart matching algorithms that connect clubs with ideal candidates based on tactical needs, budget constraints, and team chemistry data.' },
  { icon: 'file-earmark-text', title: 'AI Scouting Reports', description: 'Automated generation of comprehensive scouting reports with statistical analysis, video highlights, and comparative benchmarking.' },
  { icon: 'lightning-charge', title: 'AI Match Analytics', description: 'Real-time tactical analysis and post-match insights that reveal a player\'s decision-making quality under pressure.' },
];

export default function AIFeatures() {
  const { ref: headerRef, isInView: headerInView } = useInView();
  const { ref: imgRef, isInView: imgInView } = useInView();

  return (
    <section id="features" className="bg-[#F5F5F5] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div ref={headerRef}>
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            ARTIFICIAL INTELLIGENCE
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] max-w-[640px] ${headerInView ? 'visible' : ''}`}>
            Technology That Sees What Humans Miss
          </h2>
          <p className={`anim-fade-up font-['Inter'] text-base lg:text-lg text-[#14213D]/70 max-w-[640px] mt-4 mb-14 ${headerInView ? 'visible stagger-1' : ''}`}>
            Our AI engine analyzes thousands of data points — from match footage to biometric trends — to identify talent patterns invisible to the traditional scouting eye.
          </p>
        </div>

        {/* AI Visualization */}
        <div
          ref={imgRef}
          className={`anim-fade-up max-w-[900px] mx-auto mb-14 ${imgInView ? 'visible' : ''}`}
        >
          <img
            src="/images/ai-analysis-visualization.jpg"
            alt="AI-powered football analytics visualization"
            className="w-full h-auto rounded-xl shadow-[0_8px_32px_rgba(20,33,61,0.12)]"
            loading="lazy"
          />
        </div>

        {/* AI Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {aiFeatures.map((feature, i) => (
            <AIFeatureCard key={feature.title} {...feature} delay={0.4 + i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AIFeatureCard({ icon, title, description, delay }: { icon: string; title: string; description: string; delay: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up bg-[#14213D] rounded-2xl p-7 lg:p-9 shadow-[0_4px_20px_rgba(20,33,61,0.12)] card-hover ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="w-12 h-12 rounded-full bg-[#38A169]/15 flex items-center justify-center mb-5">
        <i className={`bi bi-${icon} text-[#38A169] text-xl`} />
      </div>
      <h3 className="font-['Poppins'] font-bold text-lg text-white mb-2.5">{title}</h3>
      <p className="font-['Inter'] text-sm text-white/70 leading-relaxed">{description}</p>
    </div>
  );
}
