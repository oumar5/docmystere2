import { Timestamp } from "firebase/firestore";

export interface Player {
  playerId: string;
  username: string;
  isHost: boolean;
  role?: 'doctor' | 'misguided' | 'mystery';
  assignedTerm?: { _id: string, name: string };
  status: 'alive' | 'eliminated';
}

export interface GameSettings {
    mode: string;
    specialtyId: string;
    subSpecialtyId?: string;
    difficulty: number;
}

export interface Game {
  id: string; // Document ID
  gameCode: string;
  status: 'waiting' | 'in_progress' | 'finished';
  settings: GameSettings;
  mysteryTerm?: { _id: string, name: string };
  players: Player[];
  hostId: string; // playerId of the host
  currentRound?: {
    roundNumber: number;
    phase: 'indices' | 'debat' | 'vote';
    indices: { playerId: string, index: string }[];
    votes: { voterId: string, votedPlayerId: string }[];
  };
  gameHistory?: { round: number, eliminatedPlayerId: string }[];
  createdAt: Timestamp;
  finishedAt?: Timestamp;
}

export interface Specialty {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  subspecialties?: { id: string; name: string }[];
}

// Collection: diagnostics
export interface Diagnostic {
  id: string; // Document ID
  name: string;
  specialtyId: string;
  difficulty: number;
  relatedTerms: { _id: string, name: string }[];
  pedagogicalSheet?: {
    definition: string;
    signs: string;
    causes: string;
  };
}
