import { testimonials } from '@/lib/data';
import StarRating from '@/components/ui/StarRating';

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-primary-600 text-sm font-semibold tracking-wider uppercase mb-3">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Real People, Real Career Transformations
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From tier-3 college grads to IIT dropouts — our students have transformed their careers with AI skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <StarRating rating={t.rating} size="md" />

              <blockquote className="mt-4 text-sm text-gray-600 leading-relaxed line-clamp-5">
                &ldquo;{t.content}&rdquo;
              </blockquote>

              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{t.name[0]}</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role} · {t.company}</div>
                </div>
              </div>

              <div className="mt-3">
                <span className="text-xs text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">
                  Completed: {t.course}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate stats */}
        <div className="mt-14 bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '₹22 LPA', label: 'Highest salary package' },
              { value: '94%', label: 'Placement rate (Elite)' },
              { value: '8,000+', label: 'Students placed' },
              { value: '4.9/5', label: 'Average course rating' },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl font-extrabold mb-1">{item.value}</div>
                <div className="text-sm text-white/70">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
