const steps = [
  { num: '01', title: 'You Enroll', desc: 'Pay ₹4,999 (or set up EMI). Get your Zoom link + Slack invite within 2 hours. Download the 15-min pre-work. You\'re ready.', bg: '#EFF6FF', color: '#2563EB' },
  { num: '02', title: 'First Session — Saturday 6 PM', desc: 'Join Zoom with 24 fellow learners. Live demo on prompting. Code along. Q&A at the end. Homework assigned — build a bot prompt, due Tuesday.', bg: '#F5F3FF', color: '#7C3AED' },
  { num: '03', title: 'Async Work (Sun–Tue)', desc: 'Watch a 20-min async video. Build your project (1–1.5 hrs). Post in Slack for feedback from mentors and peers. Solution shared Tuesday.', bg: '#ECFDF5', color: '#059669' },
  { num: '04', title: 'Next Sessions (Repeat)', desc: 'Each Saturday: new project. By Week 4 you\'ve built 3 real, deployed AI tools. Each one goes directly into your portfolio.', bg: '#FFF7ED', color: '#F97316' },
  { num: '05', title: 'Capstone — Week 4', desc: 'Pick your own AI problem. Build a working prototype. Present live to mentors and industry guests. Recorded, uploaded to GitHub, ready to show employers.', bg: '#FFFBEB', color: '#D97706' },
  { num: '06', title: 'What Happens After', desc: 'Keep all recordings and code forever. Stay in Slack. Access the hiring partner job board. Decide: Level 2, freelancing, or job hunt?', bg: '#EFF6FF', color: '#2563EB', highlighted: true },
];

export default function HowItWorksSection() {
  return (
    <section id="howitworks" className="bg-white py-[88px] px-10">
      <div className="max-w-[1200px] mx-auto">

        <div className="text-center mb-13">
          <div className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-3.5">
            The Process
          </div>
          <h2 className="font-display font-extrabold text-gray-900 mb-3.5 tracking-tight" style={{ fontSize: 'clamp(26px, 3vw, 42px)' }}>
            How a Medhify Cohort Works
          </h2>
          <p className="text-base text-gray-500 max-w-[480px] mx-auto m-0">
            From clicking enroll to landing your first AI opportunity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl p-7"
              style={{
                background: step.bg,
                border: step.highlighted ? `2px solid #DBEAFE` : undefined,
              }}
            >
              <div className="font-display font-extrabold text-sm tracking-[0.05em] mb-3" style={{ color: step.color }}>
                {step.num}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2.5">{step.title}</h3>
              <p className="text-sm text-gray-700 leading-[1.65] m-0">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
