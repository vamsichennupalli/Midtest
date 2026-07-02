import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Pricing — Medhify' };

const cohortPlans = [
  {
    id: 'level1',
    level: 'Level 1',
    name: 'Prompt Mastery',
    duration: '4 Weeks',
    price: 4999,
    emi: '₹1,667×3',
    color: '#6B7280',
    isPopular: false,
    features: [
      '4 live Saturday sessions (Zoom)',
      'AI Customer Service Bot project',
      'PDF Summarizer project',
      'Lifetime recording access',
      'Slack community + peer support',
      'Certificate of completion',
      '7-day money-back guarantee',
    ],
  },
  {
    id: 'level2',
    level: 'Level 2',
    name: 'GenAI Fundamentals',
    duration: '4 Weeks',
    price: 7999,
    emi: '₹2,667×3',
    color: '#7C3AED',
    isPopular: true,
    features: [
      '4 live Saturday sessions (Zoom)',
      'RAG Pipeline project',
      'Image Generator project',
      '1×1:1 career mentoring session',
      'All Level 1 benefits',
      'Priority Slack support',
      '7-day money-back guarantee',
    ],
  },
  {
    id: 'bundle',
    level: 'Levels 1–4',
    name: 'Full AI Career Path',
    duration: '16 Weeks',
    price: 19999,
    emi: '₹6,667×3',
    color: '#F97316',
    isPopular: false,
    features: [
      'All 4 levels included (16 weeks)',
      '15+ portfolio projects',
      'LLM fine-tuning + deployment',
      '6×1:1 career mentoring',
      'Hiring partner access',
      'Resume + LinkedIn optimisation',
      'AI role interview prep',
      '7-day money-back guarantee',
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div
        className="py-[88px] px-4 sm:px-10 text-center"
        style={{ background: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)' }}
      >
        <div className="inline-block bg-white/15 text-white text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
          Cohort Pricing
        </div>
        <h1
          className="font-display font-extrabold text-white mb-3 tracking-tight"
          style={{ fontSize: 'clamp(26px, 3vw, 42px)' }}
        >
          Invest in Your AI Career
        </h1>
        <p className="text-base text-white/60 max-w-[440px] mx-auto mb-6">
          Choose your level. Pay once. Build real projects. Get placed.
        </p>

        {/* Urgency + referral */}
        <div className="flex flex-wrap gap-3 justify-center">
          <div className="bg-accent-500/90 text-white text-xs font-semibold px-4 py-2 rounded-full">
            ⚡ Enroll by Friday — save ₹999
          </div>
          <div className="bg-white/15 text-white text-xs font-semibold px-4 py-2 rounded-full">
            👥 Refer a friend, both save ₹500
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-[72px]">
        {/* Plan cards */}
        <div className="flex flex-col md:flex-row gap-6 items-stretch mb-10">
          {cohortPlans.map((plan) => (
            <div
              key={plan.id}
              className="flex-1 bg-white rounded-2xl p-8 relative flex flex-col"
              style={{
                border: plan.isPopular ? `2.5px solid ${plan.color}` : '1px solid #E5E7EB',
                boxShadow: plan.isPopular ? `0 12px 40px ${plan.color}20` : undefined,
              }}
            >
              {plan.isPopular && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-bold px-4 py-1 rounded-full whitespace-nowrap tracking-wider"
                  style={{ background: plan.color, color: 'white' }}
                >
                  MOST POPULAR
                </div>
              )}

              <div>
                <div
                  className="text-xs font-bold uppercase tracking-[0.1em] mb-1"
                  style={{ color: plan.color }}
                >
                  {plan.level}
                </div>
                <div className="text-xl font-display font-extrabold text-gray-900 mb-1">{plan.name}</div>
                <div className="text-sm text-gray-400 mb-5">{plan.duration}</div>

                <div className="mb-2">
                  <span
                    className="font-display font-extrabold tracking-tight"
                    style={{ fontSize: 44, color: plan.color, letterSpacing: -1.5 }}
                  >
                    ₹{plan.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-sm text-gray-400 mb-6">
                  or EMI: {plan.emi} · no-cost
                </div>

                <div className="flex flex-col gap-2.5 mb-5">
                  {plan.features.map((f) => (
                    <div key={f} className="flex gap-2.5 text-sm text-gray-700">
                      <span className="text-success-500 font-bold shrink-0">✓</span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-4">
                <Link
                  href="/login"
                  className="block w-full py-3.5 rounded-xl text-base font-bold text-center transition-colors no-underline"
                  style={{
                    background: plan.isPopular ? plan.color : 'white',
                    color: plan.isPopular ? 'white' : plan.color,
                    border: plan.isPopular ? 'none' : `2px solid ${plan.color}`,
                  }}
                >
                  Enroll in {plan.level} →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <div className="bg-white border border-green-200 rounded-lg px-4 py-2.5 text-sm text-green-800">
            ✓ 7-day money-back guarantee
          </div>
          <div className="bg-white border border-yellow-200 rounded-lg px-4 py-2.5 text-sm text-yellow-800">
            ⚡ First session is always free
          </div>
          <div className="bg-white border border-primary-100 rounded-lg px-4 py-2.5 text-sm text-primary-700">
            🎓 Certificate included in all plans
          </div>
        </div>

        {/* Payment methods */}
        <div className="text-center">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5">We accept</div>
          <div className="flex gap-2 justify-center flex-wrap">
            {['Credit / Debit Card', 'UPI (GPay / PhonePe / Paytm)', 'EMI via Razorpay', 'Bank Transfer'].map((m) => (
              <span key={m} className="bg-white border border-gray-200 rounded-lg px-3.5 py-1.5 text-sm text-gray-500">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
