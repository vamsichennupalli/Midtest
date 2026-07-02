const rows = [
  { feature: 'Format', medhify: 'Live cohorts', coursera: 'Self-paced', udemy: 'Self-paced', youtube: 'Self-paced', medhifyGreen: false },
  { feature: 'Live Mentoring', medhify: '✓ Yes (1:1)', coursera: '✗ Limited', udemy: '✗ No', youtube: '✗ No', medhifyGreen: true },
  { feature: 'Completion Rate', medhify: '✓ 89%', coursera: '✗ 12%', udemy: '✗ 5%', youtube: '✗ <1%', medhifyGreen: true },
  { feature: 'Real Projects', medhify: '✓ Portfolio-ready', coursera: 'Generic quizzes', udemy: 'Generic quizzes', youtube: '✗ None', medhifyGreen: true },
  { feature: 'Job Support', medhify: '✓ Mentoring + partners', coursera: 'Job board only', udemy: '✗ None', youtube: '✗ None', medhifyGreen: true },
  { feature: 'Cost', medhify: '₹4,999–₹19,999', coursera: '₹299/mo', udemy: '₹399 one-time', youtube: 'Free', medhifyGreen: false },
];

export default function ComparisonSection() {
  return (
    <section className="bg-white py-[88px] px-10">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display font-extrabold text-gray-900 mb-3 tracking-tight" style={{ fontSize: 'clamp(26px, 3vw, 42px)' }}>
            Why Medhify Over Other Platforms?
          </h2>
          <p className="text-base text-gray-500 max-w-[480px] mx-auto m-0">
            It&apos;s not just price — it&apos;s the outcome. Cheap courses you won&apos;t finish cost more than a program that gets you hired.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden overflow-x-auto" style={{ boxShadow: '0 2px 20px rgba(0,0,0,0.07)' }}>
          <table className="w-full border-collapse text-sm bg-white" style={{ minWidth: 620 }}>
            <thead>
              <tr>
                <th className="text-left px-[22px] py-4 bg-gray-50 text-gray-500 font-semibold text-sm border-b-2 border-gray-200 w-[24%]">Feature</th>
                <th className="text-center px-[22px] py-4 bg-primary-600 text-white font-bold text-sm border-b-2 border-primary-600 w-[19%]">Medhify</th>
                {['Coursera', 'Udemy', 'YouTube'].map((col) => (
                  <th key={col} className="text-center px-[22px] py-4 bg-gray-50 text-gray-500 font-semibold text-sm border-b-2 border-gray-200 w-[19%]">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.feature}>
                  <td className={`px-[22px] py-3 text-gray-700 font-medium border-b border-gray-100 ${i % 2 === 1 ? 'bg-gray-50/60' : ''}`}>
                    {row.feature}
                  </td>
                  <td className={`px-[22px] py-3 text-center border-b border-primary-100 bg-purple-50 font-${row.medhifyGreen ? 'bold' : 'semibold'} ${row.medhifyGreen ? 'text-success-500' : 'text-primary-600'}`}>
                    {row.medhify}
                  </td>
                  {[row.coursera, row.udemy, row.youtube].map((val, j) => (
                    <td key={j} className={`px-[22px] py-3 text-center border-b border-gray-100 ${i % 2 === 1 ? 'bg-gray-50/60' : ''} ${val.startsWith('✗') ? 'text-red-400 font-semibold' : 'text-gray-400'}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 bg-gray-900 rounded-2xl px-8 py-6 flex gap-5 items-start flex-wrap">
          <div className="text-2xl shrink-0">🔑</div>
          <div>
            <div className="text-white font-bold text-[15px] mb-2">The real cost of cheap courses</div>
            <div className="text-white/60 text-sm leading-[1.7]">
              A ₹399 Udemy course with 5% completion means you probably won&apos;t finish — so the actual cost is time lost, not ₹399. Medhify&apos;s 89% completion rate and 67% job placement rate make it the highest ROI path to an AI career.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
