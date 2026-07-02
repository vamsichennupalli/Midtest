export default function WhySection() {
  return (
    <section id="why" className="bg-gray-50 py-[88px] px-10">
      <div className="max-w-[1200px] mx-auto flex gap-[72px] items-start flex-col lg:flex-row">

        {/* Left: copy */}
        <div className="flex-[1.1] min-w-[280px]">
          <div className="inline-block bg-warning-100 text-warning-800 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            The Hard Truth
          </div>

          <h2 className="font-display font-extrabold text-gray-900 mb-5 leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(26px, 2.8vw, 40px)' }}>
            Why Most AI Learners Fail<br />(And How Medhify Fixes It)
          </h2>

          <p className="text-[15px] text-gray-500 leading-[1.7] mb-7">
            Every week, 50,000+ job postings demand AI skills. But colleges don&apos;t teach it — and self-study has a brutal track record.
          </p>

          {/* Problems */}
          <div className="flex flex-col gap-4 mb-8">
            {[
              { bold: 'Free courses', rest: ' — 5% completion rate. You start, get lost, quit.' },
              { bold: 'YouTube tutorials', rest: ' — Infinite scrolling. Zero accountability. No portfolio.' },
              { bold: 'Coursera / Udemy', rest: ' — One of 100K anonymous learners. No mentors. No peer pressure. No portfolio.' },
            ].map((item) => (
              <div key={item.bold} className="flex gap-3.5 items-start">
                <div className="w-[22px] h-[22px] rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-red-500 text-[11px] font-bold">✗</span>
                </div>
                <p className="text-[15px] text-gray-700 leading-[1.6] m-0">
                  <strong className="text-gray-900">{item.bold}</strong>{item.rest}
                </p>
              </div>
            ))}
          </div>

          {/* Medhify solution box */}
          <div className="bg-white border border-primary-100 rounded-2xl px-6 py-6">
            <div className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-4">Medhify is built differently</div>
            <div className="flex flex-col gap-3">
              {[
                'Live cohorts of 25 students max — you\'re never anonymous',
                'Real mentors answering your questions live, every Saturday',
                '3 deployed portfolio projects by Week 4 — not just certificates',
                '89% completion rate vs 5% industry average',
              ].map((item) => (
                <div key={item} className="flex gap-2.5 items-start text-sm text-gray-700">
                  <span className="text-success-500 font-bold shrink-0 mt-0.5">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: chart */}
        <div className="flex-1 min-w-[260px] flex flex-col items-center pt-4">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6 text-center">
            Course Completion Rates
          </div>
          <svg viewBox="0 0 360 220" className="w-full max-w-[400px]" xmlns="http://www.w3.org/2000/svg">
            <line x1="44" y1="180" x2="340" y2="180" stroke="#E5E7EB" strokeWidth="1" />
            <line x1="44" y1="140" x2="340" y2="140" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4,4" />
            <line x1="44" y1="100" x2="340" y2="100" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4,4" />
            <line x1="44" y1="60" x2="340" y2="60" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4,4" />
            <line x1="44" y1="20" x2="340" y2="20" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4,4" />
            <text x="38" y="184" fontSize="10" fill="#9CA3AF" textAnchor="end" fontFamily="Poppins,sans-serif">0%</text>
            <text x="38" y="104" fontSize="10" fill="#9CA3AF" textAnchor="end" fontFamily="Poppins,sans-serif">50%</text>
            <text x="38" y="24" fontSize="10" fill="#9CA3AF" textAnchor="end" fontFamily="Poppins,sans-serif">100%</text>
            <rect x="54" y="38" width="52" height="142" fill="#7C3AED" rx="6" />
            <text x="80" y="30" fontSize="13" fill="#7C3AED" textAnchor="middle" fontWeight="700" fontFamily="Poppins,sans-serif">89%</text>
            <text x="80" y="200" fontSize="11" fill="#1F2937" textAnchor="middle" fontWeight="600" fontFamily="Poppins,sans-serif">Medhify</text>
            <rect x="129" y="161" width="52" height="19" fill="#C4B5FD" rx="5" />
            <text x="155" y="153" fontSize="13" fill="#8B5CF6" textAnchor="middle" fontWeight="700" fontFamily="Poppins,sans-serif">12%</text>
            <text x="155" y="200" fontSize="11" fill="#6B7280" textAnchor="middle" fontFamily="Poppins,sans-serif">Coursera</text>
            <rect x="204" y="172" width="52" height="8" fill="#BFDBFE" rx="4" />
            <text x="230" y="163" fontSize="13" fill="#9CA3AF" textAnchor="middle" fontWeight="700" fontFamily="Poppins,sans-serif">5%</text>
            <text x="230" y="200" fontSize="11" fill="#6B7280" textAnchor="middle" fontFamily="Poppins,sans-serif">Udemy</text>
            <rect x="279" y="178" width="52" height="2" fill="#E5E7EB" rx="1" />
            <text x="305" y="170" fontSize="13" fill="#9CA3AF" textAnchor="middle" fontWeight="700" fontFamily="Poppins,sans-serif">&lt;1%</text>
            <text x="305" y="200" fontSize="11" fill="#6B7280" textAnchor="middle" fontFamily="Poppins,sans-serif">YouTube</text>
          </svg>
          <div className="mt-6 bg-primary-50 rounded-xl px-5 py-4 max-w-[380px] w-full">
            <p className="text-sm text-gray-700 leading-[1.65] m-0">
              <strong className="text-primary-600">Bottom line:</strong> 67% of Medhify graduates have job offers within 3 months — compared to near-zero for self-study paths.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
