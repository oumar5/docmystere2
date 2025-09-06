import { BrainCircuit, HeartPulse, Baby } from 'lucide-react';
import type { Specialty } from './types';

export const specialties: Specialty[] = [
  {
    id: 'neurology',
    name: 'Neurologie',
    icon: BrainCircuit,
  },
  {
    id: 'cardiology',
    name: 'Cardiologie',
    icon: HeartPulse,
    subspecialties: [
      { id: 'rhythmology', name: 'Rythmologie' },
      { id: 'interventional', name: 'Cardiologie interventionnelle' },
    ],
  },
  {
    id: 'pediatrics',
    name: 'Pédiatrie',
    icon: Baby,
  },
];
