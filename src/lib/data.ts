import type { Specialty } from './types';

export const specialties: Omit<Specialty, 'icon'>[] = [
  {
    id: 'neurology',
    name: 'Neurologie',
  },
  {
    id: 'cardiology',
    name: 'Cardiologie',
    subspecialties: [
      { id: 'rhythmology', name: 'Rythmologie' },
      { id: 'interventional', name: 'Cardiologie interventionnelle' },
    ],
  },
  {
    id: 'pediatrics',
    name: 'Pédiatrie',
  },
];
