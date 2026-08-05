export interface Service {
  id: string;
  icon: string; // Lucide icon name or FontAwesome class
  title: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  deliverables: string[];
  avgRoi: string;
  category: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  industry: 'E-commerce' | 'SaaS' | 'Local Business' | 'Startup' | 'B2B';
  services: string[];
  image: string;
  results: {
    metric: string;
    label: string;
  }[];
  challenge: string;
  solution: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  photo: string;
  review: string;
  rating: number;
  resultsAchieved: string;
  videoUrl?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  description: string;
  features: {
    text: string;
    included: boolean;
  }[];
  bestFor: string;
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Pricing' | 'SEO' | 'PPC' | 'Strategy';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  website: string;
  message: string;
}

export interface AuditFormData {
  websiteUrl: string;
  email: string;
  fullName: string;
  primaryGoal: string;
}
