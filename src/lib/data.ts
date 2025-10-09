import { PlaceHolderImages } from "./placeholder-images";
import { Appointment, CareRecipient, Medication, NutritionLog, Vaccination } from "./types";

const infantAvatar = PlaceHolderImages.find(p => p.id === 'infant-avatar')?.imageUrl || '';
const seniorAvatar = PlaceHolderImages.find(p => p.id === 'senior-avatar')?.imageUrl || '';


export const careRecipients: CareRecipient[] = [
  { id: "1", name: "Baby Leo", type: "infant", avatarUrl: infantAvatar },
  { id: "2", name: "Grandma May", type: "senior", avatarUrl: seniorAvatar },
];

export const appointments: Appointment[] = [
  {
    id: "1",
    title: "appointment_title_1", // 6-Month Checkup
    doctor: "Dr. Anya Sharma",
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    status: "scheduled",
    recipientId: "1",
  },
  {
    id: "2",
    title: "appointment_title_2", // Cardiology Follow-up
    doctor: "Dr. Ben Carter",
    date: new Date(new Date().setDate(new Date().getDate() + 14)),
    status: "scheduled",
    recipientId: "2",
  },
  {
    id: "3",
    title: "appointment_title_3", // 4-Month Checkup
    doctor: "Dr. Anya Sharma",
    date: new Date("2024-05-10T10:00:00"),
    status: "completed",
    recipientId: "1",
  },
    {
    id: "4",
    title: "appointment_title_4", // Eye Exam
    doctor: "Dr. Evelyn Reed",
    date: new Date(new Date().setDate(new Date().getDate() + 30)),
    status: "scheduled",
    recipientId: "2",
  },
];

export const medications: Medication[] = [
  {
    id: "1",
    name: "medication_name_1", // Vitamin D Drops
    dosage: "400 IU",
    time: "9:00 AM",
    frequency: "Daily",
    recipientId: "1",
  },
  {
    id: "2",
    name: "medication_name_2", // Lisinopril
    dosage: "10mg",
    time: "8:00 AM",
    frequency: "Daily",
    recipientId: "2",
  },
  {
    id: "3",
    name: "medication_name_3", // Metformin
    dosage: "500mg",
    time: "8:00 PM",
    frequency: "Daily",
    recipientId: "2",
  },
  {
    id: "4",
    name: "medication_name_4", // Atorvastatin
    dosage: "20mg",
    time: "8:00 PM",
    frequency: "Daily",
    recipientId: "2",
  },
];

export const nutritionLogs: NutritionLog[] = [
  {
    id: "1",
    food: "food_name_1", // Avocado Puree
    calories: 80,
    time: "12:30 PM",
    date: new Date(),
    recipientId: "1",
  },
  {
    id: "2",
    food: "food_name_2", // Oatmeal with Berries
    calories: 250,
    time: "9:00 AM",
    date: new Date(),
    recipientId: "2",
  },
  {
    id: "3",
    food: "food_name_3", // Sweet Potato Mash
    calories: 60,
    time: "6:00 PM",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    recipientId: "1",
  },
  {
    id: "4",
    food: "food_name_4", // Grilled Salmon & Asparagus
    calories: 450,
    time: "7:00 PM",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    recipientId: "2",
  },
];

export const vaccinations: Vaccination[] = [
  {
    id: "1",
    name: "vaccine_name_1", // DTaP (Dose 3)
    date: new Date("2024-08-15T00:00:00"),
    status: "due",
    recipientId: "1",
  },
  {
    id: "2",
    name: "vaccine_name_2", // Hib (Dose 3)
    date: new Date("2024-08-15T00:00:00"),
    status: "due",
    recipientId: "1",
  },
  {
    id: "3",
    name: "vaccine_name_3", // Influenza (Flu)
    date: new Date("2023-10-05T00:00:00"),
    status: "administered",
    recipientId: "2",
  },
    {
    id: "4",
    name: "vaccine_name_4", // Pneumococcal
    date: new Date("2022-06-20T00:00:00"),
    status: "administered",
    recipientId: "2",
  },
];
