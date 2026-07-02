export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: Instructor;
  category: CourseCategory;
  level: CourseLevel;
  duration: string;
  totalLessons: number;
  totalStudents: number;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice: number;
  thumbnail: string;
  tags: string[];
  syllabus: SyllabusModule[];
  language: string;
  certificate: boolean;
  lastUpdated: string;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  rating: number;
  students: number;
  courses: number;
  expertise: string[];
}

export interface SyllabusModule {
  id: string;
  title: string;
  duration: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'project' | 'reading';
  isPreview?: boolean;
}

export interface EnrolledCourse extends Course {
  progress: number;
  completedLessons: number;
  lastAccessedAt: string;
  enrolledAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
  course: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  notIncluded: string[];
  isPopular?: boolean;
  color: string;
}

export interface Certificate {
  id: string;
  courseTitle: string;
  issuedAt: string;
  credentialId: string;
}

export type CourseCategory =
  | 'Machine Learning'
  | 'Deep Learning'
  | 'NLP'
  | 'Computer Vision'
  | 'Data Science'
  | 'Generative AI'
  | 'MLOps'
  | 'Python';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface StudentStats {
  enrolledCourses: number;
  completedCourses: number;
  certificatesEarned: number;
  hoursLearned: number;
  streak: number;
}
