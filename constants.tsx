import React from 'react';
import { Stethoscope, Activity, Heart, ShieldCheck, Microscope, UserCheck, Clock, Calendar, Award, Phone, MapPin, Mail, Zap, BadgeCheck, Users, Smile, Search, Leaf, HeartPulse, Brain, Wind, Compass, TrendingUp, Dna } from 'lucide-react';
import { Service, Testimonial, FaqItem, Stat, ProcessStep, WhyChooseItem, VideoTestimonial, Doctor } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Process', href: '/process' },
  { name: 'Reviews', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

export const STATS: Stat[] = [
  { label: 'Years Experience', value: 18, suffix: '+' },
  { label: 'Happy Patients', value: 1500, suffix: '+' },
  { label: 'Satisfaction', value: 100, suffix: '%' },
  { label: 'Specialists', value: 20, suffix: '+' },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Root-cause based medical consultation',
    description: 'Comprehensive evaluation focused on identifying and treating the underlying cause, not just symptoms.',
    icon: <Search className="w-8 h-8" />,
  },
  {
    id: 2,
    title: 'personalized medicinal treatment plans',
    description: 'Customized homeopathic remedies tailored to your unique physical and emotional needs.',
    icon: <Leaf className="w-8 h-8" />,
  },
  {
    id: 3,
    title: 'Emotional conflict identification',
    description: 'Understanding hidden emotional triggers that may impact your health and overall well-being.',
    icon: <HeartPulse className="w-8 h-8" />,
  },
  {
    id: 4,
    title: 'Brain conditioning & cognitive restructuring',
    description: 'Techniques to improve thought patterns, focus, confidence, and mental clarity.',
    icon: <Brain className="w-8 h-8" />,
  },
  {
    id: 5,
    title: 'stress-related disorder management',
    description: 'Natural support for anxiety, stress, and stress-induced health conditions.',
    icon: <Wind className="w-8 h-8" />,
  },
  {
    id: 6,
    title: 'psychosomatic disorder support',
    description: 'Holistic care for conditions where emotional factors affect physical health.',
    icon: <Activity className="w-8 h-8" />,
  },
  {
    id: 7,
    title: 'Lifestyle and resilience coaching',
    description: 'Guidance to build healthy habits, emotional strength, and long-term balance.',
    icon: <Compass className="w-8 h-8" />,
  },
  {
    id: 8,
    title: 'perfomance enchancement through mental rewiring',
    description: 'Mindset techniques to improve productivity, focus, and personal growth.',
    icon: <TrendingUp className="w-8 h-8" />,
  },
  {
    id: 9,
    title: 'Genetic expression awareness (epigenetic lifestyle guidance)',
    description: 'Lifestyle Strategies that support positive gene expression and preventive wellness.',
    icon: <Dna className="w-8 h-8" />,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Consultation',
    description: 'Book an appointment and meet our experts for an initial checkup.',
    icon: <Calendar className="w-6 h-6" />,
  },
  {
    title: 'Diagnosis',
    description: 'We perform necessary tests to understand your health condition.',
    icon: <Microscope className="w-6 h-6" />,
  },
  {
    title: 'Treatment Plan',
    description: 'A personalized treatment plan is crafted just for you.',
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: 'Recovery',
    description: 'Regular follow-ups to ensure a smooth and complete recovery.',
    icon: <Heart className="w-6 h-6" />,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Shalini chandwani',
    role: 'Patient',
    content: 'Dr. Shweta’s homoeopathic treatment helped me overcome alopecia with remarkable hair regrowth and restored my confidence. Her compassionate, personalized, and holistic approach made me feel supported and truly made a positive difference in my life.',
    rating: 5,
    image: 'https://picsum.photos/seed/sarah/100/100',
  },
  {
    id: 2,
    name: 'Harshil',
    role: 'Patient',
    content: 'From my very first call, I felt Dr. Shweta’s warmth and holistic healing approach, as she focuses on treating the root cause with patience and genuine care. Her medicines and guidance truly worked like magic for me, and I’ll always be grateful for her kindness and support.',
    rating: 5,
    image: 'https://picsum.photos/seed/michael/100/100',
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Patient',
    content: 'Booking an appointment was easy, and the wait time was minimal. Highly recommend this clinic for families.',
    rating: 4,
    image: 'https://picsum.photos/seed/emily/100/100',
  },
];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Recovered Patient',
    thumbnail: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    videoUrl: '#',
  },
  {
    id: 2,
    name: 'Amanda Smith',
    role: 'Routine Checkup',
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    videoUrl: '#',
  },
  {
    id: 3,
    name: 'Robert Wilson',
    role: 'Surgery Patient',
    thumbnail: 'https://images.unsplash.com/photo-1516574187841-693083f69802?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    videoUrl: '#',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    title: 'Advanced Technology',
    description: 'We utilize the latest medical equipment to ensure accurate diagnoses.',
    icon: <Zap className="w-12 h-12" />,
  },
  {
    title: 'Certified Experts',
    description: 'Our team consists of board-certified specialists with years of experience.',
    icon: <BadgeCheck className="w-12 h-12" />,
  },
  {
    title: 'Patient-Centric Approach',
    description: 'Your comfort and health are our top priorities in every treatment plan.',
    icon: <Users className="w-12 h-12" />,
  },
  {
    title: 'Affordable Packages',
    description: 'Premium healthcare services at competitive and transparent prices.',
    icon: <Smile className="w-12 h-12" />,
  },
];

export const DOCTORS: Doctor[] = [];
/* Hidden doctors section
[
  {
    id: 1,
    name: 'Dr. James Anderson',
    role: 'Senior Cardiologist',
    department: 'Cardiology',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Dr. Emily Chen',
    role: 'Pediatric Surgeon',
    department: 'Pediatrics',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Dr. Michael Ross',
    role: 'Neurologist',
    department: 'Neurology',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Dr. Olivia Martinez',
    role: 'Dermatologist',
    department: 'Dermatology',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
]
*/

export const FAQS: FaqItem[] = [
  {
    question: 'How do I book an appointment?',
    answer: 'You can book an appointment directly through our website using the form below, or by calling our reception desk.',
  },
  {
    question: 'Do you accept insurance?',
    answer: 'Yes, we accept most major insurance plans. Please contact our billing department for specific verification.',
  },
  {
    question: 'What are your operating hours?',
    answer: 'We are open Monday to Saturday from 8:00 AM to 8:00 PM. Emergency services are available 24/7.',
  },
  {
    question: 'Is there parking available?',
    answer: 'Yes, we have a dedicated free parking lot for all our patients visiting the clinic.',
  },
];

export const GALLERY_IMAGES = [
  '/hero-bg.jpg',
  'https://images.unsplash.com/photo-1516549655169-df83a0929140?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1512678080530-7760d81faba6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581056771107-24ca5f033842?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
];