"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { ModeSelect } from "@/components/home/mode-select";
import { JoinOrCreate } from "@/components/home/join-or-create";
import { CreateGameForm } from "@/components/home/create-game-form";
import { JoinGameForm } from "@/components/home/join-game-form";

type Step = "landing" | "mode" | "join-or-create" | "create" | "join";

export default function Home() {
  const [step, setStep] = useState<Step>("landing");

  const goBack = () => {
    if (step === "create" || step === "join") {
      setStep("join-or-create");
    } else if (step === "join-or-create") {
      setStep("mode");
    } else if (step === "mode") {
      setStep("landing");
    }
  };
  
  const renderBackButton = () => (
    <Button
      variant="ghost"
      size="sm"
      className="absolute top-4 left-4 text-muted-foreground"
      onClick={goBack}
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      Retour
    </Button>
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative">
       <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:72px_72px]"></div>
      <div className="absolute top-6">
        <Logo />
      </div>

      {step !== "landing" && renderBackButton()}

      <div className="w-full max-w-2xl mt-16">
        {(() => {
          switch (step) {
            case "mode":
              return <ModeSelect setStep={setStep} />;
            case "join-or-create":
              return <JoinOrCreate setStep={setStep} />;
            case "create":
              return <CreateGameForm />;
            case "join":
              return <JoinGameForm />;
            case "landing":
            default:
              return (
                <div className="text-center">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
                    Bienvenue sur Diagnosis Decipher
                  </h1>
                  <p className="mx-auto mt-4 max-w-[700px] text-lg text-foreground/80 md:text-xl">
                    Le jeu de déduction médicale qui transforme vos révisions en un défi passionnant.
                  </p>
                  <div className="mt-8">
                    <Button size="lg" onClick={() => setStep("mode")}>
                      Jouer
                    </Button>
                  </div>
                </div>
              );
          }
        })()}
      </div>
    </main>
  );
}
