import type { Metadata } from 'next';
import Link from 'next/link';
import { enrolledCourses, studentStats, certificates } from '@/lib/data';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'My Dashboard',
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">My Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, Vamsi! Keep up the great work. 🔥</p>
          </div>
          <Button variant="primary" href="/courses">
            + Explore Courses
          </Button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { icon: '📚', value: studentStats.enrolledCourses, label: 'Enrolled', color: 'text-primary-600' },
            { icon: '✅', value: studentStats.completedCourses, label: 'Completed', color: 'text-success-600' },
            { icon: '🏆', value: studentStats.certificatesEarned, label: 'Certificates', color: 'text-accent-600' },
            { icon: '⏱', value: `${studentStats.hoursLearned}h`, label: 'Hours Learned', color: 'text-blue-600' },
            { icon: '🔥', value: `${studentStats.streak}d`, label: 'Day Streak', color: 'text-orange-500' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main — enrolled courses */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>

            {enrolledCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-sm font-bold text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
                      >
                        {course.title}
                      </Link>
                      {course.progress === 100 && (
                        <span className="shrink-0 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                          ✓ Done
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 mt-1 mb-3">
                      {course.completedLessons} / {course.totalLessons} lessons · {course.instructor.name}
                    </p>

                    <ProgressBar
                      value={course.progress}
                      showLabel
                      color={course.progress === 100 ? 'success' : 'primary'}
                    />

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        Last accessed {new Date(course.lastAccessedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                      >
                        {course.progress === 100 ? 'Review →' : 'Resume →'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Certificates */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="text-base font-bold text-gray-900 mb-4">🏆 My Certificates</h2>

              {certificates.map((cert) => (
                <div key={cert.id} className="border border-dashed border-primary-200 rounded-xl p-4 bg-primary-50/50">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center shrink-0">
                      <span className="text-white text-lg">🏆</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800 leading-snug">{cert.courseTitle}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Issued {new Date(cert.issuedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                      <p className="text-xs text-primary-600 font-mono mt-1">{cert.credentialId}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" href="#" className="w-full mt-3">
                    Download PDF
                  </Button>
                </div>
              ))}
            </div>

            {/* Streak card */}
            <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl p-5 text-white">
              <div className="text-3xl mb-2">🔥</div>
              <h3 className="text-lg font-bold">{studentStats.streak}-Day Streak!</h3>
              <p className="text-sm text-white/80 mt-1 mb-4">
                You&apos;re on a roll! Keep learning daily to maintain your streak.
              </p>
              <div className="flex gap-1">
                {Array.from({ length: 14 }, (_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-3 rounded-sm ${
                      i < studentStats.streak % 14 ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Recommended */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="text-base font-bold text-gray-900 mb-4">Recommended for You</h2>
              <div className="space-y-3">
                {[
                  { title: 'Deep Learning & Neural Networks', tag: 'Next step from ML' },
                  { title: 'NLP with Transformers', tag: 'Popular this week' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 group cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center shrink-0 group-hover:bg-primary-200 transition-colors">
                      <span className="text-primary-600 text-lg">🤖</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800 leading-snug group-hover:text-primary-600 transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-accent-500 mt-0.5">{item.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
