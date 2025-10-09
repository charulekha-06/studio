
"use server";

import {
  getRecipeSuggestions,
  RecipeSuggestionsInput,
} from "@/ai/flows/recipe-suggestions";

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
