import { PlusCircle, LogIn } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface JoinOrCreateProps {
  setStep: (step: "create" | "join") => void;
}

export function JoinOrCreate({ setStep }: JoinOrCreateProps) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold tracking-tighter">Mystère Diagnostique</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-lg mx-auto">
        <Card
          className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary"
          onClick={() => setStep("create")}
        >
          <CardHeader className="items-center p-8">
            <PlusCircle className="w-12 h-12 mb-4 text-primary" />
            <CardTitle>Créer une partie</CardTitle>
            <CardDescription className="pt-2">Configurez une nouvelle partie et invitez vos amis.</CardDescription>
          </CardHeader>
        </Card>
        <Card
          className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary"
          onClick={() => setStep("join")}
        >
          <CardHeader className="items-center p-8">
            <LogIn className="w-12 h-12 mb-4 text-primary" />
            <CardTitle>Rejoindre une partie</CardTitle>
            <CardDescription className="pt-2">Entrez un code pour rejoindre un salon de jeu.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
