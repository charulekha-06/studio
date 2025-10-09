import { PlaceHolderImages } from "./placeholder-images";
import { Appointment, CareRecipient, Medication, NutritionLog, PreMadeRecipe, Vaccination } from "./types";

const infantAvatar = PlaceHolderImages.find(p => p.id === 'infant-avatar')?.imageUrl || '';
const seniorAvatar = PlaceHolderImages.find(p => p.id === 'senior-avatar')?.imageUrl || '';


export const careRecipients: CareRecipient[] = [
  { id: "1", name: "Baby Leo", type: "infant", avatarUrl: infantAvatar },
  { id: "2", name: "Grandma May", type: "senior", avatarUrl: seniorAvatar },
];

export const appointments: Appointment[] = [
  {
    id: "1",
    title: "appointment_title_1",
    doctor: "Dr. Anya Sharma",
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    status: "scheduled",
    recipientId: "1",
  },
  {
    id: "2",
    title: "appointment_title_2",
    doctor: "Dr. Ben Carter",
    date: new Date(new Date().setDate(new Date().getDate() + 14)),
    status: "scheduled",
    recipientId: "2",
  },
  {
    id: "3",
    title: "appointment_title_3",
    doctor: "Dr. Anya Sharma",
    date: new Date("2024-05-10T10:00:00"),
    status: "completed",
    recipientId: "1",
  },
    {
    id: "4",
    title: "appointment_title_4",
    doctor: "Dr. Evelyn Reed",
    date: new Date(new Date().setDate(new Date().getDate() + 30)),
    status: "scheduled",
    recipientId: "2",
  },
];

export const medications: Medication[] = [
  {
    id: "1",
    name: "medication_name_1",
    dosage: "400 IU",
    time: "9:00 AM",
    frequency: "Daily",
    recipientId: "1",
  },
  {
    id: "2",
    name: "medication_name_2",
    dosage: "10mg",
    time: "8:00 AM",
    frequency: "Daily",
    recipientId: "2",
  },
  {
    id: "3",
    name: "medication_name_3",
    dosage: "500mg",
    time: "8:00 PM",
    frequency: "Daily",
    recipientId: "2",
  },
  {
    id: "4",
    name: "medication_name_4",
    dosage: "20mg",
    time: "8:00 PM",
    frequency: "Daily",
    recipientId: "2",
  },
];

export const nutritionLogs: NutritionLog[] = [
  {
    id: "1",
    food: "food_name_1",
    calories: 80,
    time: "12:30 PM",
    date: new Date(),
    recipientId: "1",
  },
  {
    id: "2",
    food: "food_name_2",
    calories: 250,
    time: "9:00 AM",
    date: new Date(),
    recipientId: "2",
  },
  {
    id: "3",
    food: "food_name_3",
    calories: 60,
    time: "6:00 PM",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    recipientId: "1",
  },
  {
    id: "4",
    food: "food_name_4",
    calories: 450,
    time: "7:00 PM",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    recipientId: "2",
  },
];

export const vaccinations: Vaccination[] = [
  {
    id: "1",
    name: "vaccine_name_1",
    date: new Date("2024-08-15T00:00:00"),
    status: "due",
    recipientId: "1",
  },
  {
    id: "2",
    name: "vaccine_name_2",
    date: new Date("2024-08-15T00:00:00"),
    status: "due",
    recipientId: "1",
  },
  {
    id: "3",
    name: "vaccine_name_3",
    date: new Date("2023-10-05T00:00:00"),
    status: "administered",
    recipientId: "2",
  },
    {
    id: "4",
    name: "vaccine_name_4",
    date: new Date("2022-06-20T00:00:00"),
    status: "administered",
    recipientId: "2",
  },
];

export const preMadeRecipes: PreMadeRecipe[] = [
  {
    id: "infant-1",
    titleKey: "recipe_infant1_title",
    descriptionKey: "recipe_infant1_description",
    ingredientsKeys: ["recipe_infant1_ing1", "recipe_infant1_ing2"],
    instructionsKeys: ["recipe_infant1_inst1", "recipe_infant1_inst2", "recipe_infant1_inst3"],
    suitabilityKey: "recipe_infant1_suitability",
    patientType: "infant",
  },
  {
    id: "infant-2",
    titleKey: "recipe_infant2_title",
    descriptionKey: "recipe_infant2_description",
    ingredientsKeys: ["recipe_infant2_ing1", "recipe_infant2_ing2", "recipe_infant2_ing3"],
    instructionsKeys: ["recipe_infant2_inst1", "recipe_infant2_inst2", "recipe_infant2_inst3"],
    suitabilityKey: "recipe_infant2_suitability",
    patientType: "infant",
  },
  {
    id: "senior-1",
    titleKey: "recipe_senior1_title",
    descriptionKey: "recipe_senior1_description",
    ingredientsKeys: ["recipe_senior1_ing1", "recipe_senior1_ing2", "recipe_senior1_ing3", "recipe_senior1_ing4"],
    instructionsKeys: ["recipe_senior1_inst1", "recipe_senior1_inst2", "recipe_senior1_inst3"],
    suitabilityKey: "recipe_senior1_suitability",
    patientType: "senior",

  },
  {
    id: "senior-2",
    titleKey: "recipe_senior2_title",
    descriptionKey: "recipe_senior2_description",
    ingredientsKeys: ["recipe_senior2_ing1", "recipe_senior2_ing2", "recipe_senior2_ing3", "recipe_senior2_ing4"],
    instructionsKeys: ["recipe_senior2_inst1", "recipe_senior2_inst2", "recipe_senior2_inst3", "recipe_senior2_inst4"],
    suitabilityKey: "recipe_senior2_suitability",
    patientType: "senior",
  }
];
