
export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  icon: string;
  metaTitle: string;
  metaDescription: string;
}

export interface Testimonial {
  id: number;
  name: string;
  program: string;
  comment: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
}
