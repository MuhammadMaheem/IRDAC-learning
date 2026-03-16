export interface CourseModuleCardItem {
  id: string;
  image: string;
  date: string;
  duration: string;
  description: string;
}

export interface CourseMaterialItem {
  id: string;
  fileName: string;
  fileUrl: string;
  mimeType?: string | null;
  fileSizeBytes?: number | null;
}

export interface CourseCardItem {
  id: string;
  title: string;
  instructorName: string;
  date: string;
  durationLabel: string;
  description: string;
  image: string;
  type: string;
  category: string;
  schedule?: string | null;
  targetAudience?: string | null;
  learningObjectives?: string | null;
  materials?: CourseMaterialItem[];
}
