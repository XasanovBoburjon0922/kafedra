export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  category: string;
  author: string;
  tags: string[];
}

export interface Teacher {
  id: number;
  name: string;
  position: string;
  specialization: string;
  experience: string;
  image: string;
  description: string;
  education: string[];
  publications: string[];
  courses: string[];
  email: string;
  phone: string;
}

export interface Partner {
  id: number;
  name: string;
  logo: string;
  description: string;
  website: string;
  partnership_type: string;
  since: string;
}