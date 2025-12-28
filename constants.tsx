
import React from 'react';
import { 
  Dumbbell, 
  Music, 
  Wind, 
  Apple, 
  Bike, 
  Users 
} from 'lucide-react';
import { Service, Testimonial, FAQ, TeamMember } from './types';

export const CONTACT_INFO = {
  address: "40, Behind Prakash Petrol Pump, Tompson Ganj, Vijay Laxmi Nagar, Sitapur, Uttar Pradesh – 261001",
  phone: "+91-9044759638",
  email: "info@thefitnesscentersitapur.com",
  hours: "Mon – Sat: 5:30 AM – 10:00 PM, Sun: Limited Hours"
};

export const SERVICES: Service[] = [
  {
    id: 'aerobics',
    title: 'Aerobics',
    description: 'High-energy group workouts to improve cardiovascular health, stamina, flexibility, and fat loss.',
    benefits: ['Improves heart health', 'Burns 400–600 calories', 'Enhances balance', 'Group motivation'],
    icon: 'Wind',
    metaTitle: 'Aerobics Classes in Sitapur | The Fitness Center',
    metaDescription: 'High-energy aerobics classes in Sitapur for weight loss, stamina & flexibility.'
  },
  {
    id: 'zumba',
    title: 'Zumba',
    description: 'Fun, dance-based fitness sessions that burn calories while keeping workouts exciting and rhythmic.',
    benefits: ['Dance-based fat burning', 'Stress relief', 'Fun group sessions', 'Rhythmic workout'],
    icon: 'Music',
    metaTitle: 'Zumba Classes in Sitapur | Fun Fitness at The Fitness Center',
    metaDescription: 'Burn calories with fun Zumba classes in Sitapur. Join The Fitness Center for energetic dance workouts.'
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    description: 'One-on-one coaching customized to your body type, goals, and schedule by certified professionals.',
    benefits: ['Customized plans', 'Injury prevention', 'Faster results', '1-on-1 focus'],
    icon: 'Users',
    metaTitle: 'Personal Training in Sitapur | Certified Trainers',
    metaDescription: 'Get expert personal training in Sitapur at The Fitness Center. Customized plans & real results.'
  },
  {
    id: 'weight-training',
    title: 'Weight Training',
    description: 'Structured strength training programs for muscle building, toning, and healthy fat loss.',
    benefits: ['Muscle building', 'Fat loss', 'Strength improvement', 'Better posture'],
    icon: 'Dumbbell',
    metaTitle: 'Weight Training Gym in Sitapur | The Fitness Center',
    metaDescription: 'Build strength safely at the best weight training gym in Sitapur.'
  },
  {
    id: 'nutrition',
    title: 'Nutrition Consulting',
    description: 'Practical meal plans tailored to Indian diets and busy lifestyles for sustainable health.',
    benefits: ['Indian diet plans', 'Weight management', 'Sustainable habits', 'Goal-specific'],
    icon: 'Apple',
    metaTitle: 'Nutrition Consultant in Sitapur | The Fitness Center',
    metaDescription: 'Get expert nutrition consulting in Sitapur for weight loss and fitness goals.'
  },
  {
    id: 'cycling',
    title: 'Cycling',
    description: 'Low-impact cardio sessions for endurance, weight loss, and heart health.',
    benefits: ['Low-impact cardio', 'Heart health', 'Endurance building', 'Lower body strength'],
    icon: 'Bike',
    metaTitle: 'Indoor Cycling in Sitapur | The Fitness Center',
    metaDescription: 'Boost stamina with indoor cycling workouts in Sitapur.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Aman Verma", program: "Weight Training", comment: "I lost 12 kg in 6 months with proper guidance. Trainers here actually care about your progress.", rating: 5 },
  { id: 2, name: "Neha Singh", program: "Zumba & Aerobics", comment: "The atmosphere is friendly and motivating. Zumba sessions never feel boring!", rating: 5 },
  { id: 3, name: "Rohit Khan", program: "Personal Training", comment: "Best gym in Sitapur if you want real results without injuries.", rating: 5 },
  { id: 4, name: "Sneha Verma", program: "Nutrition Consulting", comment: "No crash diets. Just practical eating based on our Indian kitchen.", rating: 5 }
];

export const FAQS: FAQ[] = [
  { question: "Is this gym suitable for beginners?", answer: "Yes. Our trainers guide beginners step-by-step with safe and simple routines." },
  { question: "Do you provide personal trainers?", answer: "Yes. Certified personal trainers are available for customized programs." },
  { question: "Can I get a diet plan?", answer: "Absolutely. Our nutrition consultant creates practical meal plans tailored to your needs." },
  { question: "Do you offer trial sessions?", answer: "Yes, you can book a free trial session to experience our atmosphere." }
];

export const TEAM: TeamMember[] = [
  { name: "Head Trainer & Owner", role: "Founder", description: "Certified fitness professional with years of hands-on experience in strength training and body transformation." },
  { name: "Personal Trainers", role: "Expert Coaches", description: "Trained to work with beginners, athletes, and weight-loss clients." },
  { name: "Nutrition Consultant", role: "Diet Expert", description: "Specializes in Indian diets, weight management, and sustainable eating habits." }
];
