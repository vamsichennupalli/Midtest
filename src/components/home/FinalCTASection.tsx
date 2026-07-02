export default function FinalCTASection() {
  return (
    <section className="bg-gray-900 py-[88px] px-10">
      <div className="max-w-[680px] mx-auto text-center">

        {/* Live badge */}
        <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 mb-6 border" style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.3)' }}>
          <div className="w-[7px] h-[7px] rounded-full bg-accent-500 animate-pulse-dot-fast" />
          <span className="text-xs font-semibold text-accent-500 tracking-[0.05em]">Only 18 spots left — July 15 cohort</span>
        </div>

        <h2 className="font-display font-extrabold text-white mb-4 leading-[1.12] tracking-tight" style={{ fontSize: 'clamp(30px, 4vw, 50px)' }}>
          Ready to Stop Falling Behind?
        </h2>

        <p className="text-[17px] leading-[1.7] mb-9" style={{ color: 'rgba(255,255,255,0.58)' }}>
          Next cohort starts July 15 at 6 PM IST. Spots are limited to 25. Attend the first session free — then decide.
        </p>

        {/* Seat progress */}
        <div
          className="inline-block min-w-[340px] rounded-xl px-6 py-[18px] mb-8 border text-left"
          style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.1)' }}
        >
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>Seats filled · July 15 cohort</span>
            <span className="text-sm font-bold text-white">18 / 25</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div className="w-[72%] h-full rounded-full" style={{ background: 'linear-gradient(90deg, #F97316, #FBBF24)' }} />
          </div>
          <div className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.35)' }}>Estimated full: July 11 · 7 spots remaining</div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3.5 justify-center mb-7 flex-wrap">
          <button className="bg-accent-500 hover:bg-accent-600 text-white border-none px-10 py-[18px] rounded-xl text-lg font-bold min-h-[58px] tracking-[0.01em] transition-colors">
            Claim Your Spot — ₹4,999 →
          </button>
          <a
            href="https://wa.me/91"
            className="flex items-center gap-2 px-6 py-[18px] rounded-xl text-[15px] font-medium border transition-colors no-underline"
            style={{ color: 'rgba(255,255,255,0.65)', borderColor: 'rgba(255,255,255,0.18)' }}
          >
            💬 Ask on WhatsApp
          </a>
        </div>

        {/* Guarantee */}
        <div
          className="inline-flex items-center gap-2.5 rounded-xl px-5 py-3 border"
          style={{ background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.22)' }}
        >
          <span className="text-success-500 text-base">✓</span>
          <span className="text-sm leading-snug" style={{ color: 'rgba(255,255,255,0.75)' }}>
            <strong className="text-white">7-day money-back guarantee.</strong> Attend the first session. Not for you? Full refund, no questions.
          </span>
        </div>
      </div>
    </section>
  );
}
