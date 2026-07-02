import Link from 'next/link';
import { companies } from '@/lib/data';

const heroStats = [
  { value: '400+', label: 'Graduates' },
  { value: '67%', label: 'Got Job Offers' },
  { value: '89%', label: 'Completion Rate' },
  { value: '5.0★', label: 'Google Rating' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-200 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-dot" />
              <span className="text-xs font-semibold text-primary-700 tracking-wide">India&apos;s #1 AI Upskilling Platform</span>
            </div>

            {/* Headline */}
            <h1
              className="font-display font-extrabold text-gray-900 leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(36px, 4.5vw, 62px)' }}
            >
              Don&apos;t Get Left Behind.<br />
              Go from Zero to <span className="text-primary-600">AI-Ready</span> in 12 Weeks.
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Join India&apos;s most outcome-focused AI program. Build real projects, get placement support, and land your first AI role.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-3">
              <Link
                href="/courses"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-bold text-base transition-colors no-underline"
              >
                Enroll Free — First Session on Us →
              </Link>
              <a
                href="#howitworks"
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-base transition-colors no-underline"
              >
                See how it works ↓
              </a>
            </div>

            {/* Pricing note */}
            <p className="text-sm text-gray-500 mb-8 text-center lg:text-left">
              ₹4,999 for Level 1 · 7-day full refund · No card needed for first session
            </p>

            {/* Stats bar */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-8 border-t border-gray-200">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-extrabold text-gray-900 font-display">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — outcomes card */}
          <div className="flex-1 max-w-[420px] w-full hidden lg:block animate-float">
            <div
              className="rounded-3xl p-8"
              style={{
                background: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)',
                boxShadow: '0 24px 80px rgba(124,58,237,0.3)',
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs text-white/60 font-semibold tracking-widest uppercase">Career Outcomes · Cohort #8</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-[7px] h-[7px] rounded-full bg-green-400 animate-pulse-dot" />
                  <span className="text-[11px] font-semibold text-green-400">Live</span>
                </div>
              </div>

              <div className="mb-5 pb-5 border-b border-white/15">
                <div
                  className="font-display font-extrabold text-white leading-none tracking-tight"
                  style={{ fontSize: 52, letterSpacing: -2 }}
                >
                  8,000+
                </div>
                <div className="text-sm text-white/55 mt-1.5">students placed in AI roles</div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="font-display font-extrabold text-accent-400 leading-none" style={{ fontSize: 28 }}>94%</div>
                  <div className="text-xs text-white/65 mt-1.5 leading-snug">Placement rate<br />(Elite plan)</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="font-display font-extrabold text-green-400 leading-none" style={{ fontSize: 28 }}>₹22L</div>
                  <div className="text-xs text-white/65 mt-1.5 leading-snug">Highest package<br />achieved</div>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
                <span className="text-xl">🎉</span>
                <div>
                  <div className="text-sm font-semibold text-white">Ananya got ₹22 LPA offer!</div>
                  <div className="text-xs text-white/50 mt-0.5">₹8L → ₹22L · ML Engineer at Swiggy</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company logos */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-xs text-gray-400 text-center font-semibold uppercase tracking-widest mb-5">Our Graduates Work At</div>
          <div className="flex flex-wrap justify-center gap-3">
            {companies.map((co) => (
              <span
                key={co}
                className="text-sm font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-4 py-2 rounded-lg"
              >
                {co}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
