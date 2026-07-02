import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About Medhify' };

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gray-900 py-20 px-10 text-center">
        <div className="inline-block text-white/50 text-xs font-semibold tracking-widest uppercase mb-4">Our Story</div>
        <h1 className="font-display font-extrabold text-white mb-5 leading-tight tracking-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
          We Exist to Close the AI<br />Skills Gap in India
        </h1>
        <p className="text-lg text-white/60 max-w-[560px] mx-auto leading-relaxed">
          Founded by alumni who saw brilliant Indian engineers struggle to break into AI — not because of ability, but because of access.
        </p>
      </section>

      {/* Mission */}
      <section className="py-[88px] px-10">
        <div className="max-w-[1100px] mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-display font-extrabold text-gray-900 mb-6 tracking-tight" style={{ fontSize: 'clamp(24px, 2.8vw, 38px)' }}>
              Why We Started Medhify
            </h2>
            <div className="space-y-5 text-[15px] text-gray-600 leading-[1.7]">
              <p>In 2022, our founders were reviewing resumes and noticed a pattern: the most promising candidates from tier-2 and tier-3 colleges were being passed over for AI roles — not because they lacked aptitude, but because they lacked exposure to industry-relevant, hands-on curriculum.</p>
              <p>Existing online platforms served Western learners with Western datasets. Coursera and Udemy had 5–12% completion rates. YouTube had less than 1%. Students spent months starting courses they never finished, with nothing to show recruiters.</p>
              <p><strong className="text-gray-900">Medhify was built to solve exactly this.</strong> Live cohorts of 25 students. Real mentors. Real deployed projects in your portfolio after Week 1. The result: 89% completion rate and 67% of graduates with job offers in 3 months.</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Our Numbers</h3>
            <div className="grid grid-cols-2 gap-5">
              {[
                { v: '2022', l: 'Founded' },
                { v: '400+', l: 'Graduates' },
                { v: '89%', l: 'Completion rate' },
                { v: '67%', l: 'Job offers in 3 months' },
                { v: '₹12L', l: 'Highest package achieved' },
                { v: '25', l: 'Max cohort size (always)' },
                { v: '5.0★', l: 'Google Rating' },
                { v: '7-day', l: 'Full refund guarantee' },
              ].map((stat) => (
                <div key={stat.l} className="text-center">
                  <div className="font-display font-extrabold text-primary-600 mb-0.5" style={{ fontSize: 26 }}>{stat.v}</div>
                  <div className="text-xs text-gray-500">{stat.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16 px-10">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="font-display font-extrabold text-gray-900 text-center mb-10 tracking-tight" style={{ fontSize: 'clamp(24px, 2.8vw, 36px)' }}>
            Our Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🇮🇳', title: 'India First', desc: 'Every decision is made with the Indian learner in mind — their income, language, and career ambitions.' },
              { icon: '🛠', title: 'Build, Don\'t Just Learn', desc: 'We measure success by deployed projects and job offers, not course completions or certificate counts.' },
              { icon: '🤝', title: 'Never Anonymous', desc: 'Max 25 students per cohort. Real mentors who know your name. Peer accountability that actually works.' },
              { icon: '💰', title: 'Accessible Pricing', desc: 'World-class AI training shouldn\'t require a dollar salary. EMI options, referral discounts, always.' },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 text-center border border-gray-100">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed m-0">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring partners */}
      <section className="py-16 px-10">
        <div className="max-w-[1100px] mx-auto text-center">
          <h2 className="text-xl font-bold text-gray-600 mb-8">Our Graduates Work At</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Deloitte', 'Accenture', 'TCS', 'Infosys', 'Wipro', 'Flipkart', 'Swiggy', 'Razorpay', 'PhonePe', 'CRED', 'Meesho', 'Ola'].map((co) => (
              <span key={co} className="bg-gray-50 border border-gray-200 text-gray-600 font-medium text-sm px-5 py-2.5 rounded-xl">
                {co}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-16 px-10 text-center">
        <h2 className="font-display font-extrabold text-white mb-4 tracking-tight" style={{ fontSize: 'clamp(24px, 3vw, 38px)' }}>
          Ready to Join the Next Cohort?
        </h2>
        <p className="text-white/60 text-base mb-8">
          July 15 · 6 PM IST · Only 25 spots · First session free
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-accent-500 hover:bg-accent-600 text-white border-none px-8 py-4 rounded-xl font-bold text-base transition-colors">
            Claim Your Spot — ₹4,999 →
          </button>
          <Link href="/pricing" className="border border-white/20 text-white/70 hover:text-white hover:border-white/50 px-8 py-4 rounded-xl font-semibold text-base transition-colors no-underline">
            View All Plans
          </Link>
        </div>
      </section>
    </div>
  );
}
