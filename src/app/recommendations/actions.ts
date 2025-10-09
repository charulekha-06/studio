"use server";

import {
  getPersonalizedCareSuggestions,
  PersonalizedCareSuggestionsInput,
} from "@/ai/flows/personalized-care-suggestions";

export async function generateSuggestions(
  input: PersonalizedCareSuggestionsInput
) {
  try {
    const result = await getPersonalizedCareSuggestions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "toast_error_description" };
  }
}
