'use server';

/**
 * @fileOverview Generates a pedagogical sheet for a given medical diagnosis using the Gemini API.
 *
 * - generatePedagogicalSheet - A function that generates the pedagogical sheet.
 * - GeneratePedagogicalSheetInput - The input type for the generatePedagogicalSheet function.
 * - GeneratePedagogicalSheetOutput - The return type for the generatePedagogicalSheet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePedagogicalSheetInputSchema = z.object({
  diagnosisName: z.string().describe('The name of the medical diagnosis to generate a pedagogical sheet for.'),
});
export type GeneratePedagogicalSheetInput = z.infer<typeof GeneratePedagogicalSheetInputSchema>;

const GeneratePedagogicalSheetOutputSchema = z.object({
  pedagogicalSheet: z.string().describe('A detailed pedagogical sheet for the given medical diagnosis.'),
});
export type GeneratePedagogicalSheetOutput = z.infer<typeof GeneratePedagogicalSheetOutputSchema>;

export async function generatePedagogicalSheet(input: GeneratePedagogicalSheetInput): Promise<GeneratePedagogicalSheetOutput> {
  return generatePedagogicalSheetFlow(input);
}

const generatePedagogicalSheetPrompt = ai.definePrompt({
  name: 'generatePedagogicalSheetPrompt',
  input: {schema: GeneratePedagogicalSheetInputSchema},
  output: {schema: GeneratePedagogicalSheetOutputSchema},
  prompt: `Tu es un assistant expert en pédagogie médicale. Rédige une fiche synthétique et claire pour des étudiants en médecine sur le thème suivant : {{{diagnosisName}}}. La fiche doit inclure : 1. Une définition précise. 2. Les signes cliniques clés. 3. Les causes fréquentes.`,
});

const generatePedagogicalSheetFlow = ai.defineFlow(
  {
    name: 'generatePedagogicalSheetFlow',
    inputSchema: GeneratePedagogicalSheetInputSchema,
    outputSchema: GeneratePedagogicalSheetOutputSchema,
  },
  async input => {
    const {output} = await generatePedagogicalSheetPrompt(input);
    return output!;
  }
);
