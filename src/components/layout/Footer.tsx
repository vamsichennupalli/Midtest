import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#111827] py-14 px-10 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-11">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}
              >
                <span className="text-white font-display font-extrabold text-base">M</span>
              </div>
              <span className="font-display font-extrabold text-xl text-white tracking-tight">
                Medhify
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-[260px] mb-2">
              India's AI Skills Training Platform. Making every student and professional AI-ready through live cohorts and real projects.
            </p>
            <p className="text-xs text-white/20 mt-4">© 2024 Medhify Learning Pvt. Ltd.</p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-xs font-bold text-white/35 uppercase tracking-widest mb-4">Quick Links</div>
            <div className="flex flex-col gap-3">
              {[
                { href: '/#why', label: 'Why Medhify' },
                { href: '/#curriculum', label: 'Curriculum' },
                { href: '/pricing', label: 'Pricing' },
                { href: '/#faq', label: 'FAQ' },
                { href: '/#howitworks', label: 'How It Works' },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-bold text-white/35 uppercase tracking-widest mb-4">Contact</div>
            <div className="flex flex-col gap-3">
              <a href="mailto:support@medhify.com" className="text-sm text-white/50 hover:text-white transition-colors flex items-start gap-2">
                <span className="shrink-0 mt-0.5">✉</span>
                <span>support@medhify.com</span>
              </a>
              <a href="https://wa.me/91" className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-2">
                <span>💬</span> WhatsApp Us
              </a>
              <span className="text-sm text-white/30 flex items-center gap-2">
                <span>📍</span> Hyderabad, India
              </span>
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="text-xs font-bold text-white/35 uppercase tracking-widest mb-4">Follow Us</div>
            <div className="flex flex-col gap-3">
              {['LinkedIn', 'YouTube', 'Instagram', 'Twitter / X'].map((s) => (
                <a key={s} href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex gap-5 flex-wrap">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
              <a key={item} href="#" className="text-xs text-white/28 hover:text-white/70 transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="text-xs text-white/18">Made with ♥ for students who refuse to get left behind.</div>
        </div>
      </div>
    </footer>
  );
}
