import { useState } from 'react';

const platformLinks = [
  'Player Profiles',
  'Scout Network',
  'Academy Portal',
  'Analytics Dashboard',
  'AI Tools',
];

const companyLinks = [
  'About Us',
  'Careers',
  'Press Kit',
  'Privacy Policy',
  'Terms of Service',
];

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-[#14213D] pt-20 pb-10 px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L4 9V23L16 30L28 23V9L16 2Z" stroke="#FFFFFF" strokeWidth="2" fill="none" />
                <path d="M16 8L10 11.5V18.5L16 22L22 18.5V11.5L16 8Z" stroke="#38A169" strokeWidth="1.5" fill="none" />
                <circle cx="16" cy="15" r="2" fill="#38A169" />
              </svg>
              <span className="font-['Poppins'] font-bold text-xl text-white">ScoutAfrica</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              The future of football talent discovery in Africa.
            </p>
            <div className="flex items-center gap-4">
              {['twitter-x', 'linkedin', 'instagram', 'youtube'].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="text-white/60 hover:text-white transition-opacity duration-300"
                  aria-label={icon}
                >
                  <i className={`bi bi-${icon} text-lg`} />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Column */}
          <div>
            <h4 className="font-['Poppins'] font-bold text-white text-base mb-5">Platform</h4>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-['Poppins'] font-bold text-white text-base mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-['Poppins'] font-bold text-white text-base mb-5">Connect</h4>
            <p className="text-[#D4AF37] text-sm mb-5">hello@scoutafrica.com</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 h-10 px-3 rounded-lg bg-white/8 border border-white/16 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <button className="h-10 px-4 rounded-lg bg-[#D4AF37] text-[#14213D] font-['Inter'] font-semibold text-sm hover:bg-[#E0C04A] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs">&copy; 2025 ScoutAfrica. All rights reserved.</p>
          <p className="text-white/50 text-xs">Crafted with precision for Africa&apos;s football future.</p>
        </div>
      </div>
    </footer>
  );
}
