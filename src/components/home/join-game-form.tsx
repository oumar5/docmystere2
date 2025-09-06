'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const formSchema = z.object({
  gameCode: z.string().min(4, { message: 'Le code doit faire au moins 4 caractères.' }).max(10).trim(),
});

export function JoinGameForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gameCode: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const gameCode = values.gameCode.toUpperCase();
    try {
      const gameRef = doc(db, 'games', gameCode);
      const gameSnap = await getDoc(gameRef);

      if (!gameSnap.exists()) {
        toast({
          variant: 'destructive',
          title: 'Partie non trouvée',
          description: `Aucune partie trouvée avec le code ${gameCode}.`,
        });
        return;
      }

      router.push(`/game/${gameCode}`);
    } catch (error) {
      console.error(error);
       toast({
        variant: 'destructive',
        title: 'Erreur',
        description: "Impossible de vérifier le code de la partie. Veuillez réessayer.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Rejoindre une partie</CardTitle>
        <CardDescription>Entrez le code du salon pour rejoindre vos amis.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="gameCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Code de la partie</FormLabel>
                  <FormControl>
                    <Input placeholder="ABCD" {...field} onChange={(e) => field.onChange(e.target.value.toUpperCase())} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Vérification...' : 'Rejoindre'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
