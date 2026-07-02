'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { ApiCourseDetail, ApiLesson } from '@/lib/api-types';
import { formatPrice } from '@/lib/utils';

function levelColor(level: string): string {
  switch (level) {
    case 'beginner':     return 'bg-green-100 text-green-700';
    case 'intermediate': return 'bg-blue-100 text-blue-700';
    case 'advanced':     return 'bg-purple-100 text-purple-700';
    default:             return 'bg-gray-100 text-gray-700';
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function HeaderSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="bg-gray-900 animate-pulse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-5 bg-gray-700 rounded w-20" />
            <div className="h-9 bg-gray-700 rounded w-3/4" />
            <div className="h-4 bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-700 rounded w-2/3" />
            <div className="flex gap-4 mt-4">
              <div className="h-4 bg-gray-700 rounded w-32" />
              <div className="h-4 bg-gray-700 rounded w-24" />
              <div className="h-4 bg-gray-700 rounded w-28" />
            </div>
          </div>
          <div className="hidden lg:block h-64 bg-gray-700 rounded-2xl" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4 animate-pulse">
          <div className="h-7 bg-gray-200 rounded w-48" />
          <div className="h-40 bg-gray-100 rounded-2xl" />
          <div className="mt-8 h-7 bg-gray-200 rounded w-48" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 bg-gray-100 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

function LessonRow({ lesson, index }: { lesson: ApiLesson; index: number }) {
  return (
    <div className="flex items-center gap-4 px-4 py-3.5 hover:bg-gray-50 transition-colors group">
      <div className="w-7 h-7 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center text-xs font-bold shrink-0 group-hover:bg-violet-100 transition-colors">
        {index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{lesson.title}</p>
        <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{lesson.description}</p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xs text-gray-400">{formatDuration(lesson.duration_minutes)}</span>
        <a
          href={lesson.video_url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-7 h-7 rounded-full bg-violet-50 flex items-center justify-center text-violet-600 hover:bg-violet-600 hover:text-white transition-colors"
          title="Watch lesson"
        >
          <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function PurchaseCard({
  course,
  totalMinutes,
}: {
  course: ApiCourseDetail;
  totalMinutes: number;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
      <div className="relative h-40 bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="p-5">
        <div className="text-3xl font-extrabold text-gray-900 mb-4">
          {formatPrice(course.price)}
        </div>

        <button className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 px-5 rounded-xl text-sm transition-colors mb-3">
          Enroll Now
        </button>
        <button className="w-full border border-gray-200 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-5 rounded-xl text-sm transition-colors">
          Try Free Preview
        </button>

        <p className="text-center text-xs text-gray-400 mt-3">30-day money-back guarantee</p>

        <div className="mt-4 pt-4 border-t border-gray-100 space-y-2.5">
          {[
            { icon: '⏱', text: `${formatDuration(totalMinutes)} of video content` },
            { icon: '📚', text: `${course.lessons.length} lessons` },
            { icon: '📱', text: 'Mobile & desktop access' },
            { icon: '🏆', text: 'Certificate of completion' },
            { icon: '♾️', text: 'Lifetime access' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-gray-600">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CourseDetailClient({ id }: { id: string }) {
  const [course, setCourse] = useState<ApiCourseDetail | null>(null);
  const [lessons, setLessons] = useState<ApiLesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    Promise.all([
      fetch(`/api/courses/${id}`).then((r) => {
        if (!r.ok) throw new Error(r.status === 404 ? 'Course not found' : `Error ${r.status}`);
        return r.json() as Promise<{ course: ApiCourseDetail }>;
      }),
      fetch(`/api/lessons/${id}`).then((r) => {
        if (!r.ok) throw new Error(`Error ${r.status}`);
        return r.json() as Promise<{ lessons: ApiLesson[] }>;
      }),
    ])
      .then(([courseData, lessonsData]) => {
        setCourse(courseData.course);
        setLessons(lessonsData.lessons);
      })
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Failed to load course')
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <HeaderSkeleton />;

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-4">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-xl font-semibold text-gray-800">
          {error === 'Course not found' ? 'Course not found' : 'Something went wrong'}
        </p>
        <p className="text-gray-400 text-sm">{error}</p>
        <Link href="/courses" className="mt-2 text-violet-600 font-medium hover:underline text-sm">
          ← Browse all courses
        </Link>
      </div>
    );
  }

  if (!course) return null;

  const totalMinutes = lessons.reduce((sum, l) => sum + l.duration_minutes, 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-10">
          {/* Left: Course info */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${levelColor(course.level)}`}>
                {capitalize(course.level)}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
              {course.title}
            </h1>

            <p className="text-lg text-gray-300 mb-6">{course.description}</p>

            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400">
              <span>
                👨‍🏫 <span className="text-white font-medium">{course.instructor_name}</span>
              </span>
              <span>📚 {lessons.length} lessons</span>
              <span>⏱ {course.duration}</span>
              <span>👥 {course.students_enrolled.toLocaleString('en-IN')} students</span>
            </div>
          </div>

          {/* Desktop purchase card */}
          <div className="hidden lg:block">
            <PurchaseCard course={course} totalMinutes={totalMinutes} />
          </div>
        </div>
      </div>

      {/* Mobile purchase card */}
      <div className="lg:hidden px-4 py-4 bg-gray-50 border-b">
        <PurchaseCard course={course} totalMinutes={totalMinutes} />
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {/* What you'll learn */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">What You&apos;ll Learn</h2>
            <div className="grid sm:grid-cols-2 gap-3 p-6 border border-gray-200 rounded-2xl bg-gray-50">
              {[
                'Build production-ready AI systems',
                'Work with real-world Indian datasets',
                'Hands-on projects & assignments',
                'Industry best practices',
                'Career-ready portfolio projects',
                'Interview preparation guidance',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Lessons */}
          {lessons.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-bold text-gray-900">Course Curriculum</h2>
                <span className="text-sm text-gray-500">
                  {lessons.length} lessons · {formatDuration(totalMinutes)} total
                </span>
              </div>
              <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100">
                {lessons.map((lesson, i) => (
                  <LessonRow key={lesson.id} lesson={lesson} index={i} />
                ))}
              </div>
            </section>
          )}

          {/* Instructor */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Your Instructor</h2>
            <div className="flex items-start gap-5 p-6 border border-gray-200 rounded-2xl">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center shrink-0">
                <span className="text-white text-2xl font-bold">{course.instructor_name[0]}</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{course.instructor_name}</h3>
                <p className="text-sm text-violet-600 mb-3">AI &amp; Machine Learning Expert</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span>👥 {course.students_enrolled.toLocaleString('en-IN')} students</span>
                  <span>📚 {lessons.length} lessons</span>
                  <span>⏱ {course.duration}</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Desktop sidebar spacer */}
        <div className="hidden lg:block" />
      </div>
    </div>
  );
}
