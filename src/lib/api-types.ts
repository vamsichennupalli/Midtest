export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface ApiCourse {
  id: string;
  title: string;
  description: string;
  price: number;
  instructor_id: string;
  instructor_name: string;
  duration: string;
  level: Level;
  thumbnail: string;
  students_enrolled: number;
}

export interface ApiLesson {
  id: string;
  course_id: string;
  title: string;
  description: string;
  video_url: string;
  duration_minutes: number;
  order_index: number;
}

export interface ApiCourseDetail extends ApiCourse {
  lessons: ApiLesson[];
}
