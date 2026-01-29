
import React from 'react';
import { 
  Dumbbell, 
  Flame, 
  Heart, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Timer, 
  Users, 
  Calendar,
  Layers,
  Sparkles,
  Trophy
} from 'lucide-react';
import { Program, Trainer, Stat, Category } from './types';

export const STATS: Stat[] = [
  { label: 'Active Members', value: '10k+', icon: <Users size={20} className="text-cyan-400" /> },
  { label: 'Expert Trainers', value: '50+', icon: <ShieldCheck size={20} className="text-green-400" /> },
  { label: '24/7 Access', value: 'Open', icon: <Timer size={20} className="text-orange-400" /> },
  { label: 'Programs', value: '100+', icon: <Layers size={20} className="text-purple-400" /> },
];

export const PROGRAMS: Program[] = [
  {
    id: '1',
    title: 'Weight Training',
    description: 'Master the iron. Build pure strength and lean muscle mass with high-volume sets.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    intensity: 'High',
    duration: '60 min',
  },
  {
    id: '2',
    title: 'CrossFit',
    description: 'High-intensity functional movements designed to push your athletic limits.',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&q=80&w=800',
    intensity: 'High',
    duration: '45 min',
  },
  {
    id: '3',
    title: 'Yoga & Zen',
    description: 'Find your balance. A fusion of physical posture and mental meditation techniques.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    intensity: 'Medium',
    duration: '75 min',
  },
  {
    id: '4',
    title: 'HIIT Max',
    description: 'Burn calories faster with short bursts of explosive anaerobic exercise.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
    intensity: 'High',
    duration: '30 min',
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: 't1',
    name: 'Alex Rivera',
    role: 'Pro Bodybuilder',
    experience: '12 Years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=300',
    certs: ['IFBB Pro', 'NASM-CPT'],
  },
  {
    id: 't2',
    name: 'Sarah Chen',
    role: 'Yoga Master',
    experience: '8 Years',
    image: 'https://images.unsplash.com/photo-1518611012118-2960520ee8dd?auto=format&fit=crop&q=80&w=300',
    certs: ['RYT-500', 'Mobility Specialist'],
  },
  {
    id: 't3',
    name: 'Marcus Thorne',
    role: 'HIIT Specialist',
    experience: '10 Years',
    image: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80&w=300',
    certs: ['CrossFit L3', 'BSc Sports Science'],
  },
];

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Muscle Building', icon: <Dumbbell />, color: 'text-cyan-400' },
  { id: 'c2', name: 'Fat Loss', icon: <Flame />, color: 'text-orange-400' },
  { id: 'c3', name: 'Functional', icon: <Activity />, color: 'text-green-400' },
  { id: 'c4', name: 'Nutrition', icon: <Zap />, color: 'text-purple-400' },
  { id: 'c5', name: 'Rehabilitation', icon: <Heart />, color: 'text-red-400' },
];
