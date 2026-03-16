export type AdvisorySector = 'Financial' | 'Healthcare' | 'Technology' | 'Manufacturing';

export interface CaseStudyItem {
  id: string;
  title: string;
  description: string;
  sector: AdvisorySector;
  image: string;
}

export interface ApplyAdvisorFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  linkedInUrl: string;
  websiteUrl: string;
  currentJobTitle: string;
  companyName: string;
  industry: string;
  areasOfExpertise: string;
  professionalBio: string;
  education: string;
  certifications: string;
  credentialsBio: string;
  hourlyRate: string;
  availabilityWeek: string;
  availabilityTime: string;
  timeZone: string;
}

export interface ApplyAdvisorPayload {
  form: ApplyAdvisorFormData;
  attachmentName?: string;
}
