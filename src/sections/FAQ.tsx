import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const faqs = [
  {
    question: 'How do players join the platform?',
    answer: 'Players create a free profile by uploading identification, football statistics, and video footage. Our verification team reviews each application to ensure data accuracy. Once verified, your profile becomes visible to scouts and clubs across our network.',
  },
  {
    question: 'How does scout verification work?',
    answer: 'Scouts must provide proof of employment with a recognized club, academy, or agency. We verify credentials through direct contact with institutions and cross-reference with official football association databases. Verified scouts receive a badge on their profile.',
  },
  {
    question: 'Can academies register multiple players?',
    answer: 'Yes. Academy directors can create institutional accounts and bulk-upload player rosters. Each player still requires individual verification, but the academy dashboard streamlines management and provides aggregate analytics on your talent pool.',
  },
  {
    question: 'Is the platform free to use?',
    answer: 'Player profiles and basic scout search are free. Premium features — advanced analytics, AI scouting reports, recruitment pipeline management, and priority support — require a subscription. Academy and club pricing is customized based on organization size.',
  },
  {
    question: 'How is player data protected?',
    answer: 'We employ bank-grade encryption for all personal data. Player information is only visible to verified scouts and clubs with explicit permission. We are fully compliant with GDPR and African data protection regulations. Players control their privacy settings.',
  },
  {
    question: 'When will the platform officially launch?',
    answer: 'We are currently in closed beta with select academies and scouts across East and West Africa. Public launch is scheduled for Q3 2025. Waitlist members will receive early access two weeks before the public launch.',
  },
];

export default function FAQ() {
  const { ref: headerRef, isInView: headerInView } = useInView();

  return (
    <section id="faq" className="bg-[#F7F5F0] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[800px] mx-auto">
        <div ref={headerRef} className="text-center">
          <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#38A169] mb-4 ${headerInView ? 'visible' : ''}`}>
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#14213D] mb-14 ${headerInView ? 'visible' : ''}`}>
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.question} {...faq} delay={0.3 + i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer, delay }: { question: string; answer: string; delay: number }) {
  const [open, setOpen] = useState(false);
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`anim-fade-up bg-white rounded-xl shadow-[0_2px_12px_rgba(20,33,61,0.06)] overflow-hidden ${isInView ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <span className="font-['Poppins'] font-bold text-base text-[#14213D] pr-4">{question}</span>
        <i className={`bi bi-${open ? 'dash' : 'plus'} text-[#38A169] text-xl flex-shrink-0 transition-transform duration-300`} />
      </button>
      <div
        className="overflow-hidden transition-all duration-350 ease-smooth"
        style={{ maxHeight: open ? '300px' : '0', opacity: open ? 1 : 0 }}
      >
        <div className="px-6 pb-5 font-['Inter'] text-[15px] text-[#14213D]/70 leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}
