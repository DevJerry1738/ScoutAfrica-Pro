import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const contactInfo = [
  { icon: 'envelope', text: 'hello@scoutafrica.com' },
  { icon: 'geo-alt', text: 'Nairobi, Kenya \u00b7 Lagos, Nigeria \u00b7 Casablanca, Morocco' },
  { icon: 'clock', text: 'Monday \u2013 Friday, 9:00 AM \u2013 6:00 PM (EAT)' },
];

const subjects = [
  'General Inquiry',
  'Partnership',
  'Investment',
  'Press',
  'Careers',
  'Technical Support',
];

const socialLinks = [
  { icon: 'twitter-x', label: 'Twitter' },
  { icon: 'linkedin', label: 'LinkedIn' },
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'youtube', label: 'YouTube' },
];

export default function Contact() {
  const { ref: infoRef, isInView: infoInView } = useInView();
  const { ref: formRef, isInView: formInView } = useInView();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission handled by FormSubmit or similar
  };

  return (
    <section id="contact" className="bg-[#14213D] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div ref={infoRef}>
            <p className={`anim-fade-in font-['Inter'] font-semibold text-sm uppercase tracking-[0.08em] text-[#D4AF37] mb-4 ${infoInView ? 'visible' : ''}`}>
              GET IN TOUCH
            </p>
            <h2 className={`anim-fade-up font-['Poppins'] font-extrabold text-3xl lg:text-4xl text-white mb-6 ${infoInView ? 'visible stagger-1' : ''}`}>
              Let&apos;s Build the Future Together
            </h2>
            <p className={`anim-fade-up font-['Inter'] text-base text-white/70 mb-10 ${infoInView ? 'visible stagger-2' : ''}`}>
              Whether you&apos;re a potential partner, investor, or member of the football community — we&apos;d love to hear from you.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.icon} className="flex items-center gap-4">
                  <i className={`bi bi-${item.icon} text-[#D4AF37] text-lg`} />
                  <span className="font-['Inter'] text-base text-white/90">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-10">
              {socialLinks.map((social) => (
                <a
                  key={social.icon}
                  href="#"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/[0.08] flex items-center justify-center text-white hover:bg-white/15 transition-colors duration-300"
                >
                  <i className={`bi bi-${social.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div
            ref={formRef}
            className={`anim-fade-up bg-white/[0.04] rounded-2xl p-8 lg:p-10 border border-white/[0.08] ${formInView ? 'visible' : ''}`}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-[52px] rounded-lg px-4 form-input-light font-['Inter'] text-base"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-[52px] rounded-lg px-4 form-input-light font-['Inter'] text-base"
              />
              <select
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full h-[52px] rounded-lg px-4 form-input-light font-['Inter'] text-base appearance-none cursor-pointer"
              >
                <option value="" disabled>Select a Topic</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <textarea
                required
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-lg px-4 py-4 form-input-light font-['Inter'] text-base resize-y"
              />
              <button
                type="submit"
                className="w-full h-[52px] rounded-lg bg-[#38A169] text-white font-['Inter'] font-semibold text-sm uppercase tracking-wider hover:bg-[#2D8A55] hover:-translate-y-0.5 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
