import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const countries = [
  'Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cameroon',
  'Central African Republic', 'Chad', 'Comoros', 'Congo', 'Congo (DRC)', 'Djibouti', 'Egypt',
  'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea',
  'Guinea-Bissau', 'Ivory Coast', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar', 'Malawi',
  'Mali', 'Mauritania', 'Mauritius', 'Morocco', 'Mozambique', 'Namibia', 'Niger', 'Nigeria',
  'Rwanda', 'Sao Tome and Principe', 'Senegal', 'Seychelles', 'Sierra Leone', 'Somalia',
  'South Africa', 'South Sudan', 'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe',
];

const roles = [
  'Player', 'Scout', 'Club Representative', 'Academy Director', 'Agent', 'Investor', 'Tournament Organizer', 'Other',
];

export default function WaitlistCTA() {
  const { ref: headerRef, isInView: headerInView } = useInView();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    role: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="waitlist"
      className="relative py-28 lg:py-36 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/cta-background.jpg)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(20,33,61,0.85) 0%, rgba(20,33,61,0.75) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[640px] mx-auto text-center">
        <div ref={headerRef}>
          <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white ${headerInView ? 'visible' : ''}`}>
            Be Part of Africa&apos;s Football Revolution
          </h2>
          <p className={`anim-fade-up font-['Inter'] text-base lg:text-lg text-white/80 mt-4 ${headerInView ? 'visible stagger-1' : ''}`}>
            Join our exclusive waitlist and be the first to access ScoutAfrica when we launch. Whether you&apos;re a player, scout, club, academy, or investor — secure your place in the ecosystem.
          </p>
        </div>

        {submitted ? (
          <div className="anim-fade-up visible mt-12">
            <div className="text-[#D4AF37] font-['Poppins'] font-bold text-2xl mb-2">
              You&apos;re on the list! 🎉
            </div>
            <p className="text-white/70 font-['Inter'] text-base">
              We&apos;ll be in touch soon.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className={`anim-fade-up mt-12 space-y-4 ${headerInView ? 'visible stagger-2' : ''}`}
          >
            <input
              type="text"
              required
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-14 rounded-lg px-5 form-input-dark font-['Inter'] text-base"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-14 rounded-lg px-5 form-input-dark font-['Inter'] text-base"
            />
            <select
              required
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="w-full h-14 rounded-lg px-5 form-input-dark font-['Inter'] text-base appearance-none cursor-pointer"
            >
              <option value="" disabled>Select Country</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
              <option value="Other">Other</option>
            </select>
            <select
              required
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full h-14 rounded-lg px-5 form-input-dark font-['Inter'] text-base appearance-none cursor-pointer"
            >
              <option value="" disabled>I am a...</option>
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <button
              type="submit"
              disabled={submitting}
              className="w-full h-14 rounded-lg bg-[#D4AF37] text-[#14213D] font-['Inter'] font-semibold text-base uppercase tracking-[0.04em] hover:bg-[#E0C04A] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_24px_rgba(212,175,55,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Joining...
                </span>
              ) : (
                'Join the Waitlist'
              )}
            </button>
            <p className="text-white/40 font-['Inter'] text-xs text-center pt-2">
              We respect your privacy. No spam, ever. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
