'use client';

import { useState } from 'react';

const faqs = [
  {
    q: "I don't have a tech background. Can I do this?",
    a: `Absolutely. Level 1 starts from zero — we assume zero tech background.\n\nWeek 1: Learn to use ChatGPT effectively. No coding needed.\nWeeks 2–4: Build 3 real AI tools for your portfolio.\n\n85% of our students come from non-tech backgrounds — commerce, arts, engineering, business. If you can think clearly about problems, you can build with AI.`,
  },
  {
    q: "I'm busy with college / work. Can I keep up?",
    a: `Yes — Medhify is built specifically for busy students and professionals.\n\nTime commitment for Level 1: ~4 hours/week total.\n• Saturday session: 90 minutes (live coding + Q&A)\n• Async homework: 1–1.5 hours (due Tuesday)\n\nMiss a session? The recording is available forever.`,
  },
  {
    q: "What if I hate it? Can I get a refund?",
    a: `Yes. 7-day money-back guarantee, no questions asked.\n\nAttend the first Saturday session (6 PM IST). If it's not right for you, request a full refund within 7 days.\n\nReality: 95% of students who attend the first session stay. The live cohort energy and peer accountability change everything. But your money is never at risk.`,
  },
  {
    q: "Will this actually get me a job?",
    a: `We can't promise a job — but our data speaks: 67% of graduates received job offers within 3 months of finishing Level 1.\n\nWhat we provide:\n• 3+ portfolio projects (real, tangible proof of skills)\n• 1:1 career mentoring (Levels 2+ students)\n• Hiring partner access (Deloitte, Accenture, TCS)\n• Resume + LinkedIn optimisation for AI roles\n• AI role interview preparation`,
  },
  {
    q: "Can I access materials after the cohort ends?",
    a: `Yes — lifetime access to every recording, slide, project template, and resource.\n\nMany students take Level 1, then return 6 months later for Level 2. The Slack community stays active forever. You keep every project and certificate you earn.`,
  },
  {
    q: "What format is it? Zoom? In-person?",
    a: `Live on Zoom, Saturday 6–7:30 PM IST.\n\n• Works for students across India (no travel needed)\n• Recorded if you miss a session\n• Code along with screen sharing\n• Breakout rooms for group projects\n\nOccasional in-person meetups in Hyderabad, Delhi, and Bangalore.`,
  },
  {
    q: "What's included in 'lifetime access'?",
    a: `Included forever: all session recordings, slides, code examples, project starter templates, Slack community membership, certificate of completion.\n\nNot included after the cohort ends: live mentoring sessions (cohort-specific only) and access to new cohort iterations (content evolves — you may choose to re-enrol for updated material).`,
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-gray-50 py-[88px] px-10">
      <div className="max-w-[780px] mx-auto">

        <div className="text-center mb-12">
          <div className="inline-block bg-primary-100 text-primary-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-3.5">FAQ</div>
          <h2 className="font-display font-extrabold text-gray-900 m-0 tracking-tight" style={{ fontSize: 'clamp(26px, 3vw, 42px)' }}>
            Common Questions
          </h2>
        </div>

        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
          {faqs.map((faq, i) => (
            <div key={i} className={i < faqs.length - 1 ? 'border-b border-gray-200' : ''}>
              <button
                className="w-full flex items-center justify-between px-7 py-[22px] text-left transition-colors"
                style={{ background: open === i ? '#F5F3FF' : 'white', cursor: 'pointer' }}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-[15px] font-semibold text-gray-900 flex-1 pr-4 leading-snug">
                  {faq.q}
                </span>
                <span
                  className="text-[22px] font-light shrink-0 w-7 text-center leading-none transition-colors"
                  style={{ color: open === i ? '#7C3AED' : '#9CA3AF' }}
                >
                  {open === i ? '−' : '+'}
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-[380ms] ease-in-out"
                style={{ maxHeight: open === i ? 600 : 0 }}
              >
                <div className="px-7 pb-6 pt-5 bg-gray-50 text-sm text-gray-700 leading-[1.75] whitespace-pre-line">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
