export type PageRoute =
  | 'home'
  | 'about-why'
  | 'about-diversity'
  | 'about-sustainability'
  | 'services-servicenow'
  | 'services-staffing'
  | 'services-gcc'
  | 'services-country-enablement'
  | 'resources-jobs'
  | 'resources-webinars'
  | 'apn-portal'
  | 'resources-blog'
  | 'admin-blogs'
  | 'pricing'
  | 'contact';

export type ServiceNowSubSection =
  | 'servicenow-solutions'
  | 'solutions-expertise'
  | 'consulting-implementation'
  | 'talent-academy'
  | 'managed-services-optimization';

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  secondaryLabel: string;
  secondaryRoute: PageRoute;
  image: string;
  imageAlt: string;
}

export interface CoreHighlight {
  id: string;
  index: string;
  title: string;
  description: string;
  metric: string;
  iconName: 'server' | 'cloud' | 'shield' | 'cpu';
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  route: PageRoute;
  ctaLabel: string;
  highlightPoints: string[];
  featured?: boolean;
}

export interface MetricItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  context: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProjectCase {
  id: string;
  category: string;
  title: string;
  clientSector: string;
  summary: string;
  outcome: string;
  architectureNotes: string[];
  image?: string;
  imageAlt?: string;
}

export interface PricingTier {
  id: 'silver' | 'gold' | 'platinum';
  name: string;
  cadence: string;
  price: string;
  summary: string;
  features: string[];
  recommended?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export type BlogStatus = 'published' | 'draft' | 'scheduled';

export interface BlogAnalytics {
  views: number;
  portalReads: number;
  avgReadSeconds: number;
  shares: number;
  dailyViews: number[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  sourceUrl?: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  image?: string;
  imageAlt?: string;
  introParagraphs: string[];
  sections: BlogSection[];
  status: BlogStatus;
  scheduledFor?: string;
  updatedAt: string;
  analytics: BlogAnalytics;
}

export interface JobListing {
  id: string;
  title: string;
  practice: 'ServiceNow' | 'IT Staffing' | 'Cloud & Data' | 'Quality Engineering';
  location: string;
  type: 'Full-Time' | 'Contract' | 'Contract-to-Hire';
  experience: string;
  posted: string;
  summary: string;
  skills: string[];
}

export interface WebinarItem {
  id: string;
  status: 'Upcoming' | 'On-Demand';
  topicFocus: string;
  date: string;
  duration: string;
  title: string;
  speakers: string;
  summary: string;
  takeaways: string[];
  videoUrl?: string;
  posterUrl?: string;
  externalUrl?: string;
}

export interface OfficeLocation {
  region: string;
  title: string;
  lines: string[];
  phone?: string;
  email?: string;
}

export interface WebinarRegistration {
  confirmationId: string;
  webinarId: string;
  webinarTitle: string;
  webinarDate: string;
  fullName: string;
  email: string;
  company: string;
  role: string;
  phone?: string;
  attendanceMode: 'Live Individual' | 'Team Group Watch';
  questions?: string;
  smsReminder: boolean;
  submittedAt: string;
}
