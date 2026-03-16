export interface LearningIntroItem {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  actionHref?: string;
}

export interface LearningWebinarItem {
  id: string;
  title: string;
  date: string;
  comments: string;
  part: string;
  duration: string;
}

export interface LearningCourseItem {
  id: string;
  title: string;
  date: string;
  comments: string;
  description: string;
  image: string;
}

export interface LearningGuideItem {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
}

export interface CourseCatalogItem {
  id: string;
  image: string;
  date: string;
  comments: string;
  description: string;
}

export interface WebinarCatalogItem {
  id: string;
  title: string;
  date: string;
  comments: string;
  part: string;
  duration: string;
  thumbnail: string;
}
