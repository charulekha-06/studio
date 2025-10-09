
'use server';

/**
 * @fileOverview A recipe suggestion AI agent.
 *
 * - getRecipeSuggestions - A function that provides recipe suggestions based on ingredients.
 * - RecipeSuggestionsInput - The input type for the getRecipeSuggestions function.
 * - RecipeSuggestionsOutput - The return type for the getRecipeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeSuggestionsInputSchema = z.object({
  patientType: z.enum(['infant', 'senior']).describe('The type of patient: infant or senior.'),
  ingredients: z.string().describe('A comma-separated list of available ingredients.'),
});
export type RecipeSuggestionsInput = z.infer<typeof RecipeSuggestionsInputSchema>;

const RecipeSchema = z.object({
  title: z.string().describe('The title of the recipe.'),
  description: z.string().describe('A brief description of the recipe.'),
  ingredients: z.array(z.string()).describe('A list of ingredients for the recipe.'),
  instructions: z.array(z.string()).describe('A list of step-by-step instructions.'),
  suitability: z.string().describe('Why this recipe is suitable for the specified patient type (infant or senior).'),
});

const RecipeSuggestionsOutputSchema = z.object({
  recipes: z.array(RecipeSchema).describe('A list of recipe suggestions.'),
});
export type RecipeSuggestionsOutput = z.infer<typeof RecipeSuggestionsOutputSchema>;

export async function getRecipeSuggestions(
  input: RecipeSuggestionsInput
): Promise<RecipeSuggestionsOutput> {
  return recipeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeSuggestionsPrompt',
  input: {schema: RecipeSuggestionsInputSchema},
  output: {schema: RecipeSuggestionsOutputSchema},
  prompt: `You are an expert culinary assistant who specializes in creating popular, beloved, and easy-to-make recipes suitable for infants and seniors.

  Based on the following ingredients and patient type, generate 2-3 simple, healthy, and appealing recipe ideas that are well-liked. For each recipe, provide a title, a short description, a list of ingredients, step-by-step instructions, and a brief explanation of why it's suitable for the patient.

  Patient Type: {{{patientType}}}
  Available Ingredients: {{{ingredients}}}
  `,
});

const recipeSuggestionsFlow = ai.defineFlow(
  {
    name: 'recipeSuggestionsFlow',
    inputSchema: RecipeSuggestionsInputSchema,
    outputSchema: RecipeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
