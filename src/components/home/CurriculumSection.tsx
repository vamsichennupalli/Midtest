export default function CurriculumSection() {
  const projects = [
    {
      week: 'Week 1',
      icon: '🤖',
      title: 'AI Customer Service Bot',
      desc: 'Build a ChatGPT-powered bot that handles real customer queries. Deployed, live, shareable. Goes straight onto your GitHub portfolio.',
      tags: ['Prompt Engineering', 'API Integration', 'Python Basics'],
      color: '#7C3AED',
      bg: '#F5F3FF',
      border: '#E5E7EB',
    },
    {
      week: 'Weeks 2–3',
      icon: '📚',
      title: 'AI Research Tool (PDF)',
      desc: 'Ask questions, get answers from any PDF instantly. A tool employers actually use every day — and you\'ll have it in your portfolio.',
      tags: ['RAG Architecture', 'Document Processing', 'Data Extraction'],
      color: '#7C3AED',
      bg: '#F3E8FF',
      border: '#E5E7EB',
    },
    {
      week: 'Week 4',
      icon: '💡',
      title: 'Your Own AI Idea',
      desc: 'Pitch a real problem. Build a working prototype. Present live to mentors and industry guests. Recorded for your portfolio.',
      tags: ['Full AI Pipeline', 'Deployment', 'Live Presentation'],
      color: '#F97316',
      bg: '#FFF7ED',
      border: '#FED7AA',
      capstone: true,
    },
  ];

  return (
    <section id="curriculum" className="bg-white py-[88px] px-10">
      <div className="max-w-[1200px] mx-auto">

        <div className="max-w-[580px] mb-13">
          <div className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            Level 1 · 4 Weeks
          </div>
          <h2 className="font-display font-extrabold text-gray-900 mb-3.5 tracking-tight leading-[1.15]" style={{ fontSize: 'clamp(26px, 2.8vw, 40px)' }}>
            What You&apos;ll Build,<br />Not Just Learn
          </h2>
          <p className="text-base text-gray-500 leading-[1.65] m-0">
            Every session ends with a working, deployed AI tool you own. No theory-only lectures — just real projects for your portfolio.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl p-7 relative overflow-hidden transition-shadow hover:shadow-xl"
              style={{ border: `1px solid ${p.border}` }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: p.capstone ? 'linear-gradient(90deg, #F97316, #FBBF24)' : p.color }}
              />
              {p.capstone && (
                <div className="absolute top-4 right-4 text-[10px] font-bold px-2 py-1 rounded-full tracking-wide" style={{ background: '#FFF7ED', color: '#EA580C' }}>
                  CAPSTONE
                </div>
              )}
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-[22px] mb-4" style={{ background: p.bg }}>
                {p.icon}
              </div>
              <div className="text-[11px] font-bold uppercase tracking-[0.1em] mb-2" style={{ color: p.color }}>
                {p.week}
              </div>
              <h3 className="text-[17px] font-bold text-gray-900 mb-2.5 leading-snug">{p.title}</h3>
              <p className="text-sm text-gray-500 leading-[1.6] mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span key={tag} className="text-[11px] font-semibold px-2.5 py-[3px] rounded-full" style={{ background: p.bg, color: p.color }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Levels 2-4 banner */}
        <div className="bg-gray-900 rounded-2xl px-8 py-6 flex items-center justify-between gap-6 flex-wrap">
          <div>
            <div className="text-[15px] font-bold text-white mb-1">Levels 2–4: From AI Builder to Full AI Career</div>
            <div className="text-sm text-white/55">15+ portfolio projects · LLM fine-tuning · AI agents · Job placement support · 6× 1:1 career mentoring</div>
          </div>
          <a
            href="#pricing"
            className="bg-primary-600 hover:bg-primary-700 text-white px-[22px] py-[11px] rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors no-underline"
          >
            See all levels + pricing →
          </a>
        </div>
      </div>
    </section>
  );
}
