import Link from 'next/link';

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-primary-50 py-[88px] px-10">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="text-center mb-[52px]">
          <div className="inline-block bg-primary-100 text-primary-600 text-xs font-semibold tracking-[0.08em] uppercase px-3 py-[5px] rounded-full mb-3.5">
            Simple Pricing
          </div>
          <h2 className="font-display font-extrabold text-gray-900 mb-3 tracking-tight" style={{ fontSize: 'clamp(26px, 3vw, 42px)', letterSpacing: '-0.5px' }}>
            Transparent. No Surprises.
          </h2>
          <p className="text-base text-gray-500 max-w-[440px] mx-auto m-0">
            Start for free. Pay only if you love the first session.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-[22px] items-stretch mb-8">

          {/* Level 1 */}
          <div className="flex-1 bg-white rounded-[18px] px-8 py-8 relative" style={{ border: '2.5px solid #2563EB', boxShadow: '0 12px 40px rgba(37,99,235,0.12)' }}>
            <div className="absolute -top-[13px] left-1/2 -translate-x-1/2 bg-primary-600 text-white text-[11px] font-bold px-3.5 py-1 rounded-full whitespace-nowrap tracking-[0.05em]">
              MOST POPULAR
            </div>
            <div className="text-xs font-bold text-primary-600 uppercase tracking-[0.1em] mb-2">Level 1</div>
            <h3 className="text-xl font-bold text-gray-900 mb-[18px]">Prompt Mastery</h3>
            <div className="mb-[22px]">
              <span className="font-display font-extrabold text-primary-600 tracking-tight" style={{ fontSize: 44, letterSpacing: -1.5 }}>₹4,999</span>
              <div className="text-[13px] text-gray-400 mt-1.5">or ₹1,667 × 3 months EMI</div>
            </div>
            <div className="flex flex-col gap-2.5 mb-[26px] text-sm text-gray-700">
              {['4 live Saturday sessions (90 min)', '3 portfolio-ready projects', 'Private Slack community', 'Lifetime access to all materials', 'Certificate of completion'].map(f => (
                <div key={f} className="flex gap-2.5"><span className="text-success-500 font-bold shrink-0">✓</span>{f}</div>
              ))}
            </div>
            <div className="text-[13px] text-gray-500 mb-6 leading-[1.6]">
              <strong className="text-gray-900">Best for:</strong> Beginners &amp; career switchers<br />
              <strong className="text-gray-900">Time:</strong> 4 hrs/week · <strong className="text-gray-900">Next:</strong> July 15
            </div>
            <button className="w-full bg-primary-600 hover:bg-primary-700 text-white border-none py-3.5 rounded-[9px] text-base font-bold transition-colors">
              Enroll Now →
            </button>
          </div>

          {/* Level 2 */}
          <div className="flex-1 bg-white rounded-[18px] px-8 py-8 relative" style={{ border: '1px solid #E5E7EB' }}>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-[0.1em] mb-2">Level 2</div>
            <h3 className="text-xl font-bold text-gray-900 mb-[18px]">Generative AI Fundamentals</h3>
            <div className="mb-[22px]">
              <span className="font-display font-extrabold text-gray-900 tracking-tight" style={{ fontSize: 44, letterSpacing: -1.5 }}>₹7,999</span>
              <div className="text-[13px] text-gray-400 mt-1.5">or ₹2,667 × 3 months EMI</div>
            </div>
            <div className="flex flex-col gap-2.5 mb-[26px] text-sm text-gray-700">
              {['6 live sessions + 2 Q&A evenings', '5 capstone projects', '1:1 career mentoring (3 sessions)', 'Hiring partner access', 'LinkedIn certificate + badge'].map(f => (
                <div key={f} className="flex gap-2.5"><span className="text-success-500 font-bold shrink-0">✓</span>{f}</div>
              ))}
            </div>
            <div className="text-[13px] text-gray-500 mb-6 leading-[1.6]">
              <strong className="text-gray-900">Best for:</strong> Career changers &amp; freelancers<br />
              <strong className="text-gray-900">Time:</strong> 6 hrs/week · <strong className="text-gray-900">Next:</strong> July 22
            </div>
            <button className="w-full bg-white hover:bg-primary-50 text-primary-600 py-3.5 rounded-[9px] text-base font-bold transition-colors" style={{ border: '2px solid #2563EB' }}>
              Enroll Now →
            </button>
          </div>

          {/* Full Path */}
          <div className="flex-1 rounded-[18px] px-8 py-8 relative" style={{ background: '#1F2937', border: '2px solid #F97316' }}>
            <div className="absolute -top-[13px] left-1/2 -translate-x-1/2 bg-accent-500 text-white text-[11px] font-bold px-3.5 py-1 rounded-full whitespace-nowrap tracking-[0.05em]">
              BEST VALUE — SAVE ₹5,000
            </div>
            <div className="text-xs font-bold text-accent-500 uppercase tracking-[0.1em] mb-2">Levels 1–4</div>
            <h3 className="text-xl font-bold text-white mb-[18px]">Full AI Career Path</h3>
            <div className="mb-[22px]">
              <span className="font-display font-extrabold text-white tracking-tight" style={{ fontSize: 44, letterSpacing: -1.5 }}>₹19,999</span>
              <div className="text-[13px] mt-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>or ₹6,667 × 3 months EMI</div>
            </div>
            <div className="flex flex-col gap-2.5 mb-[26px] text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
              {['All Levels 1 + 2 + 3 + 4', '12 weeks live cohorts', '15+ portfolio projects', '6× 1:1 career mentoring', 'Job placement support'].map(f => (
                <div key={f} className="flex gap-2.5"><span className="text-success-500 font-bold shrink-0">✓</span>{f}</div>
              ))}
            </div>
            <div className="text-[13px] mb-6 leading-[1.6]" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Best for:</strong> Complete career transformation<br />
              <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Next:</strong> July 15
            </div>
            <button className="w-full bg-accent-500 hover:bg-accent-600 text-white border-none py-3.5 rounded-[9px] text-base font-bold transition-colors">
              Enroll Full Path →
            </button>
          </div>
        </div>

        {/* Offers */}
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          <div className="bg-white border border-yellow-200 rounded-lg px-4 py-2.5 text-[13px] text-yellow-800">⚡ Enroll by Friday — save ₹999</div>
          <div className="bg-white border border-yellow-200 rounded-lg px-4 py-2.5 text-[13px] text-yellow-800">👥 Refer a friend — both get ₹1,500 off</div>
          <div className="bg-white border border-green-200 rounded-lg px-4 py-2.5 text-[13px] text-green-800">✓ 7-day full refund — attend first session. Not for you? Full refund.</div>
        </div>

        {/* Payment methods */}
        <div className="text-center">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-[0.08em] mb-2.5">We accept</div>
          <div className="flex gap-2 justify-center flex-wrap">
            {['Credit / Debit Card', 'UPI (GPay / PhonePe / Paytm)', 'EMI via Razorpay', 'Bank Transfer'].map((m) => (
              <span key={m} className="bg-white border border-gray-200 rounded-md px-3.5 py-1.5 text-[13px] text-gray-500">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
