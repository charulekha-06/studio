export type CareRecipient = {
  id: string;
  name: string;
  type: "infant" | "senior";
  avatarUrl: string;
  birthDate: string;
};

export type Appointment = {
  id: string;
  title: string;
  doctor: string;
  date: string; // ISO 8601 format
  status: "scheduled" | "completed" | "canceled";
  recipientId: string;
};

export type Medication = {
  id:string;
  name: string;
  dosage: string;
  time: string;
  frequency: string;
  recipientId: string;
};

export type NutritionLog = {
  id: string;
  food: string;
  calories: number;
  time: string;
  date: string; // ISO 8601 format
  recipientId: string;
};

export type Vaccination = {
  id: string;
  name: string;
  date: string; // ISO 8601 format
  status: "administered" | "due";
  recipientId: string;
};

export type PreMadeRecipe = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  ingredientsKeys: string[];
  instructionsKeys: string[];
  suitabilityKey: string;
  patientType: "infant" | "senior";
};
