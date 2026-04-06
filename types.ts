import { ReactNode } from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
  image?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  videoThumbnail?: string;
}

export interface VideoTestimonial {
  id: number;
  name: string;
  role: string;
  thumbnail: string;
  videoUrl: string; // Placeholder for actual video logic
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: ReactNode;
  image?: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: ReactNode;
  image?: string;
}

export interface Doctor {
  id: number;
  name: string;
  role: string;
  image: string;
  department: string;
}