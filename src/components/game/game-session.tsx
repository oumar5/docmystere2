"use client";

import { useState, useEffect } from "react";
import type { Game, Player } from "@/lib/types";
import { Lobby } from "./lobby";
import { UsernamePrompt } from "./username-prompt";
import { Logo } from "@/components/common/logo";

interface GameSessionProps {
  initialGame: Game;
}

export function GameSession({ initialGame }: GameSessionProps) {
  const [game, setGame] = useState<Game>(initialGame);
  const [currentUser, setCurrentUser] = useState<Player | null>(null);

  useEffect(() => {
    // In a real app, this would be a real-time listener (e.g., Firestore onSnapshot).
    // For now, we simulate a new player joining after 3 seconds.
    const timer = setTimeout(() => {
      setGame(prevGame => {
        const newPlayer: Player = { id: `user_${Date.now()}`, username: "NouveauJoueur", isHost: false, status: "alive" };
        if (prevGame.players.find(p => p.username === "NouveauJoueur")) {
          return prevGame;
        }
        return {
          ...prevGame,
          players: [...prevGame.players, newPlayer],
        };
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Check localStorage for an existing user session for this game.
    const userData = localStorage.getItem(`user_${game.gameCode}`);
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    }
  }, [game.gameCode]);

  const handleSetUser = (username: string) => {
    const newUser: Player = {
        id: `user_${Date.now()}`,
        username,
        isHost: game.players.length === 0,
        status: 'alive'
    };
    setCurrentUser(newUser);
    setGame(prevGame => ({
        ...prevGame,
        players: [...prevGame.players, newUser]
    }));
    localStorage.setItem(`user_${game.gameCode}`, JSON.stringify(newUser));
  };


  const renderGameStatus = () => {
    switch (game.status) {
      case "waiting":
        return <Lobby game={game} currentUser={currentUser} />;
      case "in_progress":
        return <div>Le jeu a commencé ! (À implémenter)</div>;
      case "finished":
        return <div>Fin de la partie ! (À implémenter)</div>;
      default:
        return <div>Chargement...</div>;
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
