import { GameSession } from "@/components/game/game-session";
import type { Game } from "@/lib/types";

// This is mock data. In a real app, you would fetch this from your database
// based on the gameCode.
const createMockGame = (gameCode: string): Game => ({
  id: "game_123",
  gameCode: gameCode.toUpperCase(),
  status: "waiting",
  settings: {
    specialty: "Cardiologie",
    difficulty: 2,
  },
  players: [
    { id: "user_1", username: "DocSavant", isHost: true, status: "alive" },
    { id: "user_2", username: "InterneStressé", isHost: false, status: "alive" },
    { id: "user_3", username: "Mister Hyde", isHost: false, status: "alive" },
  ],
  hostId: "user_1",
});

export default function GamePage({ params }: { params: { gameCode: string } }) {
  const gameData = createMockGame(params.gameCode);

  return <GameSession initialGame={gameData} />;
}
