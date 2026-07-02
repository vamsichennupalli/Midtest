'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { ApiCourse, Level } from '@/lib/api-types';
import { formatPrice } from '@/lib/utils';

const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];

function levelColor(level: Level): string {
  switch (level) {
    case 'beginner':     return 'bg-green-100 text-green-700';
    case 'intermediate': return 'bg-blue-100 text-blue-700';
    case 'advanced':     return 'bg-purple-100 text-purple-700';
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden animate-pulse">
      <div className="h-44 bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-full" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between">
          <div className="h-5 bg-gray-200 rounded w-1/4" />
          <div className="h-3 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course }: { course: ApiCourse }) {
  return (
    <Link href={`/courses/${course.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 h-full flex flex-col">
        <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${levelColor(course.level)}`}>
              {capitalize(course.level)}
            </span>
            <span className="text-xs text-gray-400">{course.duration}</span>
          </div>

          <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2 line-clamp-2 group-hover:text-violet-600 transition-colors">
            {course.title}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2 mb-3 flex-1">
            {course.description}
          </p>

          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center shrink-0">
              <span className="text-white text-[10px] font-bold">{course.instructor_name[0]}</span>
            </div>
            <span className="text-xs text-gray-600 truncate">{course.instructor_name}</span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-base font-bold text-gray-900">{formatPrice(course.price)}</span>
            <span className="text-xs text-gray-400">
              {course.students_enrolled.toLocaleString('en-IN')} students
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<ApiCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<Level | 'all'>('all');

  useEffect(() => {
    const url =
      activeLevel === 'all' ? '/api/courses' : `/api/courses?level=${activeLevel}`;

    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json() as Promise<{ courses: ApiCourse[]; total: number }>;
      })
      .then((data) => setCourses(data.courses))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Failed to load courses')
      )
      .finally(() => setLoading(false));
  }, [activeLevel]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div
        className="py-16 px-4 sm:px-10 text-center"
        style={{ background: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)' }}
      >
        <div className="inline-block bg-white/15 text-white text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
          All Courses
        </div>
        <h1
          className="font-extrabold text-white mb-4 tracking-tight"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
        >
          Learn AI &amp; Machine Learning
        </h1>
        <p className="text-base text-white/60 max-w-[520px] mx-auto">
          Practical courses built for Indian students and professionals. Go from zero to production.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-sm font-semibold text-gray-600 mr-1">Level:</span>

          {(['all', ...LEVELS] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setActiveLevel(lvl)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeLevel === lvl
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-violet-400 hover:text-violet-600'
              }`}
            >
              {lvl === 'all' ? 'All' : capitalize(lvl)}
            </button>
          ))}

          {!loading && !error && (
            <span className="ml-auto text-sm text-gray-400">
              {courses.length} course{courses.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Error state */}
        {error && (
          <div className="text-center py-20">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-800 font-semibold mb-1">Could not load courses</p>
            <p className="text-gray-400 text-sm mb-4">{error}</p>
            <button
              onClick={() => setActiveLevel(activeLevel)}
              className="text-violet-600 text-sm font-medium hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Course grid */}
        {!error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : courses.map((course) => <CourseCard key={course.id} course={course} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && courses.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg font-medium">No courses at this level yet.</p>
            <button
              onClick={() => setActiveLevel('all')}
              className="mt-3 text-violet-600 text-sm font-medium hover:underline"
            >
              View all courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
