'use server';

/**
 * @fileOverview A personalized care suggestion AI agent.
 *
 * - getPersonalizedCareSuggestions - A function that provides personalized care suggestions.
 * - PersonalizedCareSuggestionsInput - The input type for the getPersonalizedCareSuggestions function.
 * - PersonalizedCareSuggestionsOutput - The return type for the getPersonalizedCareSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCareSuggestionsInputSchema = z.object({
  patientType: z.enum(['infant', 'senior']).describe('The type of patient: infant or senior.'),
  nutritionData: z.string().describe('Logged nutrition data, including food intake and feeding schedules.'),
  medicationData: z.string().describe('Logged medication data, including dosage and timing.'),
  appointmentData: z.string().describe('Logged appointment data, including dates and times.'),
  vaccinationData: z.string().describe('Logged vaccination data, including dates and types.'),
  carePlanGoals: z.string().describe('The goals of the care plan.'),
});
export type PersonalizedCareSuggestionsInput = z.infer<typeof PersonalizedCareSuggestionsInputSchema>;

const PersonalizedCareSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.string().describe('A personalized care suggestion based on the provided data.')
  ).describe('A list of personalized care suggestions.'),
  rationale: z.string().describe('The AI rationale for these suggestions.'),
});
export type PersonalizedCareSuggestionsOutput = z.infer<typeof PersonalizedCareSuggestionsOutputSchema>;

export async function getPersonalizedCareSuggestions(
  input: PersonalizedCareSuggestionsInput
): Promise<PersonalizedCareSuggestionsOutput> {
  return personalizedCareSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCareSuggestionsPrompt',
  input: {schema: PersonalizedCareSuggestionsInputSchema},
  output: {schema: PersonalizedCareSuggestionsOutputSchema},
  prompt: `You are an AI assistant that specializes in providing personalized care suggestions for caregivers of infants and seniors.

  Based on the following data, provide a list of care suggestions and a rationale for these suggestions.

  Patient Type: {{{patientType}}}
  Nutrition Data: {{{nutritionData}}}
  Medication Data: {{{medicationData}}}
  Appointment Data: {{{appointmentData}}}
  Vaccination Data: {{{vaccinationData}}}
  Care Plan Goals: {{{carePlanGoals}}}

  Suggestions:
  {{#each suggestions}}
  - {{{this}}}
  {{/each}}

  Rationale: {{{rationale}}}
  `,
});

const personalizedCareSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedCareSuggestionsFlow',
    inputSchema: PersonalizedCareSuggestionsInputSchema,
    outputSchema: PersonalizedCareSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
