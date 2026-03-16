import { create } from 'zustand';
import { CourseCardItem } from '@/features/learning/types/course-management.types';

type CourseState = {
  courses: CourseCardItem[];
  addCourse: (course: CourseCardItem) => void;
};

export const useCourseStore = create<CourseState>((set) => ({
  courses: [],
  addCourse: (course) => set((state) => ({ courses: [course, ...state.courses] })),
}));
