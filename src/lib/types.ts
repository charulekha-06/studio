

export type Caregiver = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  relationshipStatus?: string;
  numberOfKids?: number;
  relationshipToInfant?: string;
};

export type CareRecipient = {
  id: string;
  firstName: string;
  lastName: string;
  isInfant: boolean;
  dateOfBirth: string;
  caregiverId: string;
  gender?: 'male' | 'female' | 'other';
  weight?: number;
  height?: number;
};

export type Appointment = {
  id: string;
  careRecipientId: string;
  timestamp?: string; // ISO 8601 format
  location?: string;
  provider?: string;
  purpose?: string;
  notes?: string; // Used for status
};

export type Medication = {
  id:string;
  careRecipientId: string;
  name?: string;
  dosage?: string;
  frequency?: string;
  route?: string;
  timeOfDay?: 'Day' | 'Night' | 'Any';
  notes?: string;
};

export type NutritionRecord = {
  id: string;
  careRecipientId: string;
  timestamp?: string; // ISO 8601 format
  foodName?: string;
  quantity?: number;
  unit?: string;
  notes?: string;
};

export type Vaccination = {
  id: string;
  careRecipientId: string;
  name?: string;
  dateAdministered?: string; // ISO 8601 format
  nextDueDate?: string; // ISO 8601 format
  notes?: string;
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

    
