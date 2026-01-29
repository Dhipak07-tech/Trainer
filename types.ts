import React from 'react';

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  intensity: 'Low' | 'Medium' | 'High';
  duration: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  certs: string[];
}

export interface Stat {
  label: string;
  value: string;
  // Fix: Imported React to resolve the missing React namespace for ReactNode
  icon: React.ReactNode;
}

export interface Category {
  id: string;
  name: string;
  // Fix: Imported React to resolve the missing React namespace for ReactNode
  icon: React.ReactNode;
  color: string;
}
