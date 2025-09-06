'use server';

import {
  doc,
  setDoc,
  Timestamp,
  updateDoc,
  arrayUnion,
  getDoc,
} from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { db } from './firebase';
import type { Game, GameSettings, Player } from './types';

function generateGameCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

interface CreateGameArgs {
  username: string;
  settings: GameSettings;
}

export async function createGame(args: CreateGameArgs): Promise<{ gameId: string; player: Player } | null> {
  try {
    const gameCode = generateGameCode();
    const gameId = gameCode; // Use gameCode as document ID for easy lookup
    const hostPlayerId = uuidv4();

    const hostPlayer: Player = {
      playerId: hostPlayerId,
      username: args.username,
      isHost: true,
      status: 'alive',
    };

    const newGame: Game = {
      id: gameId,
      gameCode,
      status: 'waiting',
      settings: args.settings,
      players: [hostPlayer],
      hostId: hostPlayerId,
      createdAt: Timestamp.now(),
    };

    await setDoc(doc(db, 'games', gameId), newGame);

    return { gameId, player: hostPlayer };
  } catch (error) {
    console.error('Error creating game:', error);
    return null;
  }
}

export async function joinGame(
  gameId: string,
  username: string
): Promise<Player | null> {
  try {
    const gameRef = doc(db, 'games', gameId);
    const gameSnap = await getDoc(gameRef);

    if (!gameSnap.exists()) {
      throw new Error('Game not found');
    }

    const gameData = gameSnap.data() as Game;

    if (gameData.players.some((p) => p.username === username)) {
      // Optional: Handle username already exists case
      // For now, we allow it, but a real implementation might want to prevent it.
    }

    const newPlayer: Player = {
      playerId: uuidv4(),
      username,
      isHost: false,
      status: 'alive',
    };

    await updateDoc(gameRef, {
      players: arrayUnion(newPlayer),
    });

    return newPlayer;
  } catch (error) {
    console.error('Error joining game:', error);
    return null;
  }
}