import { createClient } from '@supabase/supabase-js';

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          updated_at?: string;
        };
      };
      courses: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string;
          long_description: string;
          instructor_id: string;
          category: string;
          level: 'Beginner' | 'Intermediate' | 'Advanced';
          duration: string;
          total_lessons: number;
          total_students: number;
          rating: number;
          review_count: number;
          price: number;
          original_price: number;
          thumbnail: string;
          tags: string[];
          language: string;
          certificate: boolean;
          last_updated: string;
          is_bestseller: boolean;
          is_new: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          description: string;
          long_description: string;
          instructor_id: string;
          category: string;
          level: 'Beginner' | 'Intermediate' | 'Advanced';
          duration: string;
          total_lessons?: number;
          total_students?: number;
          rating?: number;
          review_count?: number;
          price: number;
          original_price: number;
          thumbnail: string;
          tags?: string[];
          language?: string;
          certificate?: boolean;
          last_updated?: string;
          is_bestseller?: boolean;
          is_new?: boolean;
          created_at?: string;
        };
        Update: {
          slug?: string;
          title?: string;
          description?: string;
          long_description?: string;
          instructor_id?: string;
          category?: string;
          level?: 'Beginner' | 'Intermediate' | 'Advanced';
          duration?: string;
          total_lessons?: number;
          total_students?: number;
          rating?: number;
          review_count?: number;
          price?: number;
          original_price?: number;
          thumbnail?: string;
          tags?: string[];
          language?: string;
          certificate?: boolean;
          last_updated?: string;
          is_bestseller?: boolean;
          is_new?: boolean;
        };
      };
      instructors: {
        Row: {
          id: string;
          name: string;
          title: string;
          bio: string;
          avatar: string;
          rating: number;
          students: number;
          courses: number;
          expertise: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          title: string;
          bio: string;
          avatar: string;
          rating?: number;
          students?: number;
          courses?: number;
          expertise?: string[];
          created_at?: string;
        };
        Update: {
          name?: string;
          title?: string;
          bio?: string;
          avatar?: string;
          rating?: number;
          students?: number;
          courses?: number;
          expertise?: string[];
        };
      };
      enrollments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          progress: number;
          completed_lessons: number;
          enrolled_at: string;
          last_accessed_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          progress?: number;
          completed_lessons?: number;
          enrolled_at?: string;
          last_accessed_at?: string;
        };
        Update: {
          progress?: number;
          completed_lessons?: number;
          last_accessed_at?: string;
        };
      };
      certificates: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          course_title: string;
          credential_id: string;
          issued_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          course_title: string;
          credential_id: string;
          issued_at?: string;
        };
        Update: {
          course_title?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      course_level: 'Beginner' | 'Intermediate' | 'Advanced';
      lesson_type: 'video' | 'quiz' | 'project' | 'reading';
    };
  };
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type InsertTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];

export type UpdateTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];

export type Enums<T extends keyof Database['public']['Enums']> =
  Database['public']['Enums'][T];
