"use client";

import { doc, getDoc } from "firebase/firestore";
import useSWR from "swr";

import { db } from "@/lib/firebase";
import { GameSession } from "@/components/game/game-session";
import type { Game } from "@/lib/types";

const fetcher = async ([, gameCode]: [string, string]): Promise<Game | null> => {
  const gameRef = doc(db, "games", gameCode);
  const gameSnap = await getDoc(gameRef);

  if (!gameSnap.exists()) {
    return null;
  }

  return gameSnap.data() as Game;
};

export default function GamePage({ params }: { params: { gameCode: string } }) {
  const { data: gameData, error } = useSWR(
    params.gameCode ? ["game", params.gameCode] : null,
    fetcher
  );

  if (error) return <div>Erreur de chargement de la partie.</div>;
  if (!gameData) return <div>Chargement de la partie...</div>;

  return <GameSession initialGame={gameData} />;
}
