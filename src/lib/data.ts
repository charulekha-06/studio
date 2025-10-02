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
    title: "6-Month Checkup",
    doctor: "Dr. Anya Sharma",
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    status: "scheduled",
    recipientId: "1",
  },
  {
    id: "2",
    title: "Cardiology Follow-up",
    doctor: "Dr. Ben Carter",
    date: new Date(new Date().setDate(new Date().getDate() + 14)),
    status: "scheduled",
    recipientId: "2",
  },
  {
    id: "3",
    title: "4-Month Checkup",
    doctor: "Dr. Anya Sharma",
    date: new Date("2024-05-10T10:00:00"),
    status: "completed",
    recipientId: "1",
  },
    {
    id: "4",
    title: "Eye Exam",
    doctor: "Dr. Evelyn Reed",
    date: new Date(new Date().setDate(new Date().getDate() + 30)),
    status: "scheduled",
    recipientId: "2",
  },
];

export const medications: Medication[] = [
  {
    id: "1",
    name: "Vitamin D Drops",
    dosage: "400 IU",
    time: "9:00 AM",
    frequency: "Daily",
    recipientId: "1",
  },
  {
    id: "2",
    name: "Lisinopril",
    dosage: "10mg",
    time: "8:00 AM",
    frequency: "Daily",
    recipientId: "2",
  },
  {
    id: "3",
    name: "Metformin",
    dosage: "500mg",
    time: "8:00 PM",
    frequency: "Daily",
    recipientId: "2",
  },
  {
    id: "4",
    name: "Atorvastatin",
    dosage: "20mg",
    time: "8:00 PM",
    frequency: "Daily",
    recipientId: "2",
  },
];

export const nutritionLogs: NutritionLog[] = [
  {
    id: "1",
    food: "Avocado Puree",
    calories: 80,
    time: "12:30 PM",
    date: new Date(),
    recipientId: "1",
  },
  {
    id: "2",
    food: "Oatmeal with Berries",
    calories: 250,
    time: "9:00 AM",
    date: new Date(),
    recipientId: "2",
  },
  {
    id: "3",
    food: "Sweet Potato Mash",
    calories: 60,
    time: "6:00 PM",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    recipientId: "1",
  },
  {
    id: "4",
    food: "Grilled Salmon & Asparagus",
    calories: 450,
    time: "7:00 PM",
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
    recipientId: "2",
  },
];

export const vaccinations: Vaccination[] = [
  {
    id: "1",
    name: "DTaP (Dose 3)",
    date: new Date("2024-08-15T00:00:00"),
    status: "due",
    recipientId: "1",
  },
  {
    id: "2",
    name: "Hib (Dose 3)",
    date: new Date("2024-08-15T00:00:00"),
    status: "due",
    recipientId: "1",
  },
  {
    id: "3",
    name: "Influenza (Flu)",
    date: new Date("2023-10-05T00:00:00"),
    status: "administered",
    recipientId: "2",
  },
    {
    id: "4",
    name: "Pneumococcal",
    date: new Date("2022-06-20T00:00:00"),
    status: "administered",
    recipientId: "2",
  },
];
