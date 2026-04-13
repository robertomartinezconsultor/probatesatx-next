export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceFrontmatter {
  title: string;
  description: string;
  slug: string;
  silo: 'probate' | 'estate-planning';
  price: number;
  schemaType: string;
  relatedServices: string[];
  relatedPosts: string[];
  faqItems: FAQItem[];
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  slug: string;
  date: string;
  author: string;
  silo: 'probate' | 'estate-planning' | 'inherited-property';
  tags: string[];
  relatedServices: string[];
  canonicalUrl?: string;
}

export interface PageFrontmatter {
  title: string;
  description: string;
}
