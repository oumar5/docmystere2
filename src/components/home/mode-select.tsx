import { Users, User, Trophy } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ModeSelectProps {
  setStep: (step: "join-or-create") => void;
}

const gameModes = [
  {
    title: "Mystère Diagnostique",
    description: "Démasquez les imposteurs dans un jeu de déduction sociale.",
    icon: Users,
    action: (setStep: ModeSelectProps['setStep']) => setStep("join-or-create"),
    disabled: false,
  },
  {
    title: "Diagnostic en solo",
    description: "Entraînez-vous seul avec des cas cliniques.",
    icon: User,
    disabled: true,
  },
  {
    title: "Défi tournant",
    description: "Affrontez vos amis dans un mode compétitif.",
    icon: Trophy,
    disabled: true,
  },
];

export function ModeSelect({ setStep }: ModeSelectProps) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold tracking-tighter">Choisissez un mode de jeu</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {gameModes.map((mode) => (
          <Card 
            key={mode.title}
            className={`transition-all hover:shadow-lg hover:-translate-y-1 ${mode.disabled ? 'bg-muted/50 cursor-not-allowed' : 'cursor-pointer hover:border-primary'}`}
            onClick={() => !mode.disabled && mode.action?.(setStep)}
          >
            <CardHeader className="items-center">
              <mode.icon className="w-10 h-10 mb-4 text-primary" />
              <CardTitle>{mode.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{mode.description}</CardDescription>
              {mode.disabled && <p className="text-xs text-destructive mt-2">(Bientôt disponible)</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
