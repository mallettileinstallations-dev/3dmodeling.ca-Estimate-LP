import React from 'react';

export interface ProjectType {
  id: number;
  title: string;
  category: string;
  image: string;
  location: string;
}

export interface ServiceType {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TestimonialType {
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
}

export enum RenderingStyle {
  PHOTOREALISTIC = 'Photorealistic',
  ARTISTIC = 'Artistic/Watercolor',
  CONCEPTUAL = 'Conceptual',
  VIRTUAL_REALITY = '360 VR Tour'
}