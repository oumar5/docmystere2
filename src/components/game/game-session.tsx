"use client";

import { useState, useEffect } from "react";
import { doc } from "firebase/firestore";
import { useDocumentData } from "react-firebase-hooks/firestore";
import { db } from "@/lib/firebase";
import type { Game, Player } from "@/lib/types";
import { Lobby } from "./lobby";
import { UsernamePrompt } from "./username-prompt";
import { Logo } from "@/components/common/logo";
import { joinGame } from "@/lib/actions";

interface GameSessionProps {
  initialGame: Game;
}

export function GameSession({ initialGame }: GameSessionProps) {
  const gameRef = doc(db, "games", initialGame.id);
  const [game, loading, error] = useDocumentData(gameRef);

  const [currentUser, setCurrentUser] = useState<Player | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem(`user_${initialGame.id}`);
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    }
  }, [initialGame.id]);

  const handleSetUser = async (username: string) => {
    const newPlayer = await joinGame(initialGame.id, username);
    if (newPlayer) {
        setCurrentUser(newPlayer);
        localStorage.setItem(`user_${initialGame.id}`, JSON.stringify(newPlayer));
    }
    // TODO: Handle error case
  };


  const renderGameStatus = () => {
    if (loading) return <div>Chargement de la partie...</div>;
    if (error) return <div>Erreur: {error.message}</div>
    if (!game) return <div>Partie non trouvée.</div>;

    switch (game.status) {
      case "waiting":
        return <Lobby game={game as Game} currentUser={currentUser} />;
      case "in_progress":
        return <div>Le jeu a commencé ! (À implémenter)</div>;
      case "finished":
        return <div>Fin de la partie ! (À implémenter)</div>;
      default:
        return <div>État de jeu inconnu.</div>;
    }
  };
  
  return (
    <div className="flex min-h-screen flex-col items-center p-4 bg-background">
      <header className="w-full max-w-6xl mx-auto flex justify-between items-center py-4">
        <Logo/>
      </header>
      <main className="w-full flex-1 flex flex-col items-center justify-center">
        {currentUser ? renderGameStatus() : <UsernamePrompt onSetUsername={handleSetUser} />}
      </main>
    </div>
  );
}
