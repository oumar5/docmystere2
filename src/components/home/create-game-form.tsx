'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { specialties } from '@/lib/data';
import type { Specialty } from '@/lib/types';
import { createGame } from '@/lib/actions';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  username: z.string().min(2, { message: 'Le pseudonyme doit faire au moins 2 caractères.' }).max(20),
  specialtyId: z.string({ required_error: 'Veuillez sélectionner une spécialité.' }),
  subSpecialtyId: z.string().optional(),
  difficulty: z.enum(['1', '2', '3'], { required_error: 'Veuillez sélectionner une difficulté.' }),
});

export function CreateGameForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [selectedSpecialty, setSelectedSpecialty] = useState<Omit<Specialty, 'subspecialties'> | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      difficulty: '2',
    },
  });
  
  const handleSpecialtyChange = (specialtyId: string) => {
    form.setValue('specialtyId', specialtyId);
    const spec = specialties.find(s => s.id === specialtyId) || null;
    setSelectedSpecialty(spec);
    form.resetField('subSpecialtyId');
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const gameData = await createGame({
        username: values.username,
        settings: {
          specialtyId: values.subSpecialtyId ?? values.specialtyId,
          difficulty: parseInt(values.difficulty, 10),
          mode: "diagnostic_mystery"
        }
      });
      if (gameData && gameData.gameId && gameData.player) {
        localStorage.setItem(`user_${gameData.gameId}`, JSON.stringify(gameData.player));
        router.push(`/game/${gameData.gameId}`);
      } else {
        throw new Error('La création de la partie a échoué.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: error instanceof Error ? error.message : 'Une erreur inconnue est survenue.',
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Créer une partie</CardTitle>
        <CardDescription>Configurez les paramètres de votre nouvelle partie.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Votre pseudonyme</FormLabel>
                  <FormControl>
                    <Input placeholder="DocSavant" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="specialtyId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Spécialité</FormLabel>
                  <Select onValueChange={handleSpecialtyChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir une spécialité" />
                      </Trigger>
                    </FormControl>
                    <SelectContent>
                      {specialties.map(spec => (
                        <SelectItem key={spec.id} value={spec.id}>{spec.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {selectedSpecialty?.subspecialties && (
              <FormField
                control={form.control}
                name="subSpecialtyId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sous-spécialité</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir une sous-spécialité (optionnel)" />
                        </Trigger>
                      </FormControl>
                      <SelectContent>
                        {selectedSpecialty.subspecialties?.map(sub => (
                          <SelectItem key={sub.id} value={sub.id}>{sub.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="difficulty"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Niveau de difficulté</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4"
                    >
                      {[1, 2, 3].map(level => (
                        <FormItem key={level} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={String(level)} id={`diff-${level}`}/>
                          </FormControl>
                          <FormLabel htmlFor={`diff-${level}`} className="font-normal">
                            Niveau {level}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Création...' : 'Créer la partie'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
