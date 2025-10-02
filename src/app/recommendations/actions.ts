"use server";

import {
  getPersonalizedCareSuggestions,
  PersonalizedCareSuggestionsInput,
} from "@/ai/flows/personalized-care-suggestions";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const recommendationsSchema = z.object({
  patientType: z.enum(["infant", "senior"]),
  nutritionData: z.string().min(10, "Please provide more details on nutrition."),
  medicationData: z
    .string()
    .min(10, "Please provide more details on medications."),
  appointmentData: z
    .string()
    .min(10, "Please provide more details on appointments."),
  vaccinationData: z
    .string()
    .min(10, "Please provide more details on vaccinations."),
  carePlanGoals: z
    .string()
    .min(10, "Please describe the care plan goals in more detail."),
});

export async function generateSuggestions(
  input: PersonalizedCareSuggestionsInput
) {
  try {
    const result = await getPersonalizedCareSuggestions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate suggestions." };
  }
}
