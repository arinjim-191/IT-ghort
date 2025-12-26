
export interface Course {
  id: string;
  title: string;
  category: string;
  image: string;
  instructor: string;
  price?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface FAQItemData {
  id: string;
  question: string;
  answer: string;
}
