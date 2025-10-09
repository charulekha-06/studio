
"use server";

import {
  getRecipeSuggestions,
  RecipeSuggestionsInput,
} from "@/ai/flows/recipe-suggestions";
import { z } from "zod";

export const recipeSchema = z.object({
  patientType: z.enum(["infant", "senior"]),
  ingredients: z.string().min(3, "Please provide some ingredients."),
});

export async function generateRecipes(
  input: RecipeSuggestionsInput
) {
  try {
    const result = await getRecipeSuggestions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "toast_error_description" };
  }
}
