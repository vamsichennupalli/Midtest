'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { ApiCourse } from '@/lib/api-types';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';

function levelColor(level: string): string {
  switch (level) {
    case 'beginner':     return 'bg-green-100 text-green-700';
    case 'intermediate': return 'bg-blue-100 text-blue-700';
    case 'advanced':     return 'bg-purple-100 text-purple-700';
    default:             return 'bg-gray-100 text-gray-700';
  }
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden animate-pulse">
      <div className="h-44 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-200 rounded w-4/5" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-3 bg-gray-200 rounded w-1/5" />
        </div>
      </div>
    </div>
  );
}

export default function CoursesPreviewSection() {
  const [courses, setCourses] = useState<ApiCourse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/courses')
      .then((r) => (r.ok ? (r.json() as Promise<{ courses: ApiCourse[] }>) : Promise.reject()))
      .then((data) => setCourses(data.courses.slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!loading && courses.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-primary-600 text-sm font-semibold tracking-wider uppercase mb-3">
              Featured Courses
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Most Popular AI Courses
            </h2>
          </div>
          <Button variant="outline" href="/courses">
            View All Courses →
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : courses.map((course) => (
                <Link key={course.id} href={`/courses/${course.id}`} className="group block">
                  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 h-full flex flex-col">
                    <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${levelColor(course.level)}`}>
                          {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors flex-1">
                        {course.title}
                      </h3>
                      <p className="text-xs text-gray-500 mb-3">{course.instructor_name}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <span className="text-sm font-bold text-gray-900">{formatPrice(course.price)}</span>
                        <span className="text-xs text-gray-400">{course.duration}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
