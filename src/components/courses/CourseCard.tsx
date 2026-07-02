import Link from 'next/link';
import type { Course } from '@/lib/types';
import { formatPrice, getDiscount, getLevelColor } from '@/lib/utils';
import StarRating from '@/components/ui/StarRating';
import Badge from '@/components/ui/Badge';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const discount = getDiscount(course.originalPrice, course.price);

  return (
    <Link href={`/courses/${course.slug}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden card-hover">
        {/* Thumbnail */}
        <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-2">
            {course.isBestseller && (
              <Badge variant="accent">🏅 Bestseller</Badge>
            )}
            {course.isNew && (
              <Badge variant="success">✨ New</Badge>
            )}
          </div>
          <div className="absolute top-3 right-3 bg-white/90 text-primary-700 text-xs font-bold px-2 py-1 rounded-lg">
            -{discount}%
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getLevelColor(course.level)}`}>
              {course.level}
            </span>
            <span className="text-xs text-gray-500">{course.category}</span>
          </div>

          <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {course.title}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2 mb-3">
            {course.description}
          </p>

          <div className="flex items-center gap-1.5 mb-3">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
              <span className="text-white text-xs font-bold">{course.instructor.name[0]}</span>
            </div>
            <span className="text-xs text-gray-600">{course.instructor.name}</span>
          </div>

          <StarRating rating={course.rating} reviewCount={course.reviewCount} />

          <div className="flex items-center gap-3 mt-2 mb-4 text-xs text-gray-500">
            <span>📚 {course.totalLessons} lessons</span>
            <span>⏱ {course.duration}</span>
            <span>🏆 Certificate</span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-gray-900">{formatPrice(course.price)}</span>
              <span className="text-sm text-gray-400 line-through">{formatPrice(course.originalPrice)}</span>
            </div>
            <span className="text-xs text-gray-500">{course.language}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
