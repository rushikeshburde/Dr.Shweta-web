import React from 'react';
import { Stethoscope, Activity, Heart, ShieldCheck, Microscope, UserCheck, Clock, Calendar, Award, Phone, MapPin, Mail, Zap, BadgeCheck, Users, Smile, Search, Leaf, HeartPulse, Brain, Wind, Compass, TrendingUp, Dna } from 'lucide-react';
import { Service, Testimonial, FaqItem, Stat, ProcessStep, WhyChooseItem, VideoTestimonial, Doctor } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Process', href: '/process' },
  { name: 'Reviews', href: '/testimonials' },
  { name: 'Book Appointment', href: '/appointment' },
];

export const STATS: Stat[] = [
  { label: 'Years Experience', value: 18, suffix: '+' },
  { label: 'Happy Patients', value: 1500, suffix: '+' },
  { label: 'Satisfaction', value: 100, suffix: '%' },

];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Root-cause based medical consultation',
    description: 'Comprehensive evaluation focused on identifying and treating the underlying cause, not just symptoms.',
    icon: <Search className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'personalized medicinal treatment plans',
    description: 'Customized homeopathic remedies tailored to your unique physical and emotional needs.',
    icon: <Leaf className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    title: 'Emotional conflict identification',
    description: 'Understanding hidden emotional triggers that may impact your health and overall well-being.',
    icon: <HeartPulse className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    title: 'Brain conditioning & cognitive restructuring',
    description: 'Techniques to improve thought patterns, focus, confidence, and mental clarity.',
    icon: <Brain className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 5,
    title: 'stress-related disorder management',
    description: 'Natural support for anxiety, stress, and stress-induced health conditions.',
    icon: <Wind className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 6,
    title: 'psychosomatic disorder support',
    description: 'Holistic care for conditions where emotional factors affect physical health.',
    icon: <Activity className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 7,
    title: 'Lifestyle and resilience coaching',
    description: 'Guidance to build healthy habits, emotional strength, and long-term balance.',
    icon: <Compass className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 8,
    title: 'perfomance enchancement through mental rewiring',
    description: 'Mindset techniques to improve productivity, focus, and personal growth.',
    icon: <TrendingUp className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 9,
    title: 'Genetic expression awareness (epigenetic lifestyle guidance)',
    description: 'Lifestyle Strategies that support positive gene expression and preventive wellness.',
    icon: <Dna className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1543674892-7d64d45df18b?auto=format&fit=crop&w=300&q=80',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Consultation',
    description: 'Book an appointment and meet our experts for an initial checkup.',
    icon: <Calendar className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Diagnosis',
    description: 'We perform necessary tests to understand your health condition.',
    icon: <Microscope className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Treatment Plan',
    description: 'A personalized treatment plan is crafted just for you.',
    icon: <Activity className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Recovery',
    description: 'Regular follow-ups to ensure a smooth and complete recovery.',
    icon: <Heart className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0929140?auto=format&fit=crop&w=300&q=80',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Saneeta Vhora',
    role: 'Patient',
    content: 'Dr Shweta is my colleague, very very affectionate, hard working, intelligent and honest. You can rely on her 100% as a doctor, guide and friend. She is a wonderful human being. She is always ready to update her knowledge and learn new remedies, so that her every patient is healed. Homeopathy is such a wonderful blessing to the humanity and Im proud that Dr Shweta is doing  her best in homoeopathy.',
    rating: 5,
    image: 'https://picsum.photos/seed/sarah/100/100',
  },
  {
    id: 2,
    name: 'Harshil Mehta',
    role: 'Patient',
    content: 'Hello everyone.. if you are reading this, believe me, that divine is giving you a signal and a chance to manifest the right healer for all your health problems and holistic wellness.. Dont miss the same.. Trust me, you will thank yourself later and wont regret.. In my first conversation with Dr. Shweta over a phone call only, I could sense the warmth and healing mindset she has for anyone who comes to her with a problem..  Unlike a typical medical practitioner who focuses on the problem to treat, she works with patients at a deeper level to find root cause of symptoms and treats them holistically.. She has amazing listening skills and patience which allows the patient to express their problems.. Apart from being a learned Homeopath, she has deep understanding of spirituality and energy..  Her medicine and consultations worked like magic for me.. I will forever be indebted to her for just being kind and  gentle healer for me.',
    rating: 5,
    image: 'https://picsum.photos/seed/michael/100/100',
  },
  {
    id: 3,
    name: 'Nisha',
    role: 'Patient',
    content: 'Dr. Shweta is the best .... I have met. She is kind, a very good listener, friendly and has the patience of the whole world for you. Dr. Shweta doesnt just work on symptoms but on the root cause. She makes you get to know the way your body and mind works, so that you can tackle your future problems also. I got not only a doctor but a very good friend who is always there for me.',
    rating: 4,
    image: 'https://picsum.photos/seed/emily/100/100',
  },
  {
    id: 4,
    name: 'Anushree Kishore',
    role: 'Patient',
    content: 'I recently started therapy with Dr. Shweta Dubey, and even in this short time, the experience has been very positive and reassuring. Dr. Dubey creates an environment that feels safe, calm, and welcoming from the very first session.What I appreciate most about her approach is how attentively she listens. She takes the time to understand my thoughts and feelings without judgment, which makes it easier to open up and talk honestly about my experiences. Her thoughtful questions and gentle guidance have already helped me start reflecting on certain patterns in my thinking and behavior.I am grateful to have started this journey with Dr. Shweta Dubey and look forward to continuing therapy and learning more about myself through her guidance and support.',
    rating: 5,
    image: 'https://picsum.photos/seed/emily/100/100',
  },
  {
    id: 5,
    name: 'Aamira Ruman Pathan',
    role: 'Patient',
    content: 'I am deeply grateful to Dr. Shweta for the exceptional care I received for my hair loss and PCOD.Before beginning treatment, I was extremely anxious and concerned about my health.With the prescribed homeopathic medicines and personalized guidance, I gradually began to see noticeable improvement.My hair fall reduced significantly, and the overall quality of my hair improved.My PCOD symptoms became much more controlled and manageable over time.What truly stood out was the compassionate and positive counselling I received.The doctor listened attentively, addressed all my concerns, and explained every step clearly.I always felt supported, reassured, and hopeful throughout the process.The holistic approach enhanced not only my physical health but also my emotional well-being.I wholeheartedly recommend Dr. Shweta to anyone seeking sincere, dedicated, and effective treatment.',
    rating: 5,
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
    question: 'What is Mind-Body Healing?',
    answer: 'Mind-Body healing recognizes the deep connection between emotional well-being and physical health. Stress, emotional imbalance, and unresolved experiences can influence the body. Through a personalized and holistic approach, we help harmonize the mind and body to perform deep and lasting healing.',
  },
  {
    question: 'How long does the treatment process take?',
    answer: 'Healings is a personalized journey. The duration of treatment depends on the nature of the condition, its duration, and the overall health of the patient. Acute conditions often respond quickly, while chronic concerns may require a longer, deeper healing process.',
  },
  {
    question: 'Are there any side effects from homeopathic medicines?',
    answer: 'Homeopathic remedies are prepared in highly refined dilutions and are generally free from harmful side effects when taken under professional supervision.',
  },
  {
    question: 'Do you offer online consultation?',
    answer: 'Yes, we offer private online consultations for patients who prefer the comfort and convenience of receiving care from home. Medicines and guidance can be arranged accordingly.',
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