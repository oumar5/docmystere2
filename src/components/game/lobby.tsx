"use client";

import { useState } from 'react';
import { Copy, Share2, Users, Crown } from 'lucide-react';
import type { Game, Player } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';

interface LobbyProps {
  game: Game;
  currentUser: Player | null;
}

export function Lobby({ game, currentUser }: LobbyProps) {
  const { toast } = useToast();
  const isHost = currentUser?.id === game.hostId;

  const copyCode = () => {
    navigator.clipboard.writeText(game.gameCode);
    toast({
      title: "Code copié !",
      description: "Le code de la partie a été copié dans le presse-papiers.",
    });
  };

  const shareGame = () => {
     if (navigator.share) {
      navigator.share({
        title: 'Rejoignez ma partie de Diagnosis Decipher !',
        text: `Rejoignez ma partie avec le code : ${game.gameCode}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      copyCode();
      toast({
        title: "Partage non supporté",
        description: "Votre navigateur ne supporte pas le partage direct. Le code a été copié à la place.",
      });
    }
  };


  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col lg:flex-row gap-8">
      <Card className="flex-1 lg:max-w-sm">
        <CardHeader>
          <CardTitle>Salon d'attente</CardTitle>
          <CardDescription>Partagez le code pour que vos amis rejoignent la partie.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2 text-center">
            <Label htmlFor="game-code">Code de la partie</Label>
            <div 
              id="game-code" 
              className="text-5xl font-extrabold tracking-widest text-primary font-code bg-muted rounded-lg py-4"
            >
              {game.gameCode}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="w-full" onClick={copyCode}>
              <Copy className="mr-2 h-4 w-4" /> Copier
            </Button>
            <Button className="w-full" onClick={shareGame}>
              <Share2 className="mr-2 h-4 w-4" /> Partager
            </Button>
          </div>
          {isHost && (
            <Button size="lg" className="w-full" disabled={game.players.length < 2}>
              {game.players.length < 2 ? 'En attente de joueurs...' : 'Démarrer la partie'}
            </Button>
          )}
        </CardContent>
      </Card>
      
      <Card className="flex-[2]">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5"/>
            Joueurs ({game.players.length})
          </CardTitle>
          <CardDescription>
            {isHost ? "Vous pouvez démarrer la partie quand tout le monde est là." : "En attente que l'hôte lance la partie."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64 pr-4">
            <ul className="space-y-3">
              {game.players.map((player) => (
                <li key={player.id} className="flex items-center justify-between bg-secondary p-3 rounded-md">
                  <span className="font-medium text-secondary-foreground">
                    {player.username}
                    {player.id === currentUser?.id && ' (Vous)'}
                  </span>
                  {player.isHost && <Crown className="h-5 w-5 text-yellow-500" />}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
