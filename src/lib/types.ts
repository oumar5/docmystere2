export interface Player {
  id: string;
  username: string;
  isHost: boolean;
  role?: 'doctor' | 'misguided' | 'mystery';
  status: 'alive' | 'eliminated';
}

export interface Game {
  id: string;
  gameCode: string;
  status: 'waiting' | 'in_progress' | 'finished';
  settings: {
    specialty: string;
    subSpecialty?: string;
    difficulty: number;
  };
  players: Player[];
  hostId: string;
}

export interface Specialty {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  subspecialties?: { id: string; name: string }[];
}
