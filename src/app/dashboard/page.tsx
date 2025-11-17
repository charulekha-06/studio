
"use client";

import { AppShell } from "@/components/layout/app-shell";
import {
  Activity,
  Calendar,
  Pill,
  Plus,
  UserPlus,
  Utensils,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { PageHeader } from "@/components/layout/page-header";
import { CareRecipient, Appointment, Medication, NutritionRecord } from "@/lib/types";
import { useLanguage } from "@/context/language-context";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit, orderBy } from "firebase/firestore";
import { useEffect, useState } from "react";
import { format, subDays } from "date-fns";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AddAppointmentDialog } from "../appointments/add-appointment-dialog";
import { AppointmentReminder } from "../appointments/appointment-reminder";
import { useRecipient } from "@/context/recipient-context";
import { AddMedicationDialog } from "../medications/add-medication-dialog";
import { MedicationReminder } from "../medications/medication-reminder";


export default function Dashboard() {
  const { t, language } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const { selectedRecipient: recipient, isLoading: isLoadingRecipients } = useRecipient();

  const appointmentsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/appointments`),
      where('timestamp', '>', new Date().toISOString()),
      orderBy('timestamp', 'asc'),
      limit(2)
    );
  }, [firestore, user, recipient]);

  const medicationsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/medications`),
      limit(2)
    );
  }, [firestore, user, recipient]);
  
  const sevenDaysAgo = subDays(new Date(), 7).toISOString();
  const nutritionQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/nutritionRecords`),
      where('timestamp', '>=', sevenDaysAgo),
      orderBy('timestamp', 'desc')
    );
  }, [firestore, user, recipient]);

  const { data: upcomingAppointments } = useCollection<Appointment>(appointmentsQuery);
  const { data: todaysMedications } = useCollection<Medication>(medicationsQuery);
  const { data: recentNutrition } = useCollection<NutritionRecord>(nutritionQuery);

  const nutritionChartData = useMemoFirebase(() => {
    if (!recentNutrition) return [];
    
    const dailyTotals: {[key: string]: number} = {};

    recentNutrition.forEach(record => {
      if (record.timestamp && record.quantity) {
        const date = format(new Date(record.timestamp), 'EEE');
        dailyTotals[date] = (dailyTotals[date] || 0) + record.quantity;
      }
    });

    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dayKey = format(date, 'EEE');
      chartData.push({
        date: dayKey,
        calories: dailyTotals[dayKey] || 0,
      });
    }
    
    return chartData;
  }, [recentNutrition]);


  const chartConfig = {
    calories: {
      label: t('calories'),
      color: "hsl(var(--primary))",
    },
  };
  
  if (isLoadingRecipients) {
    return <AppShell><div>Loading...</div></AppShell>;
  }

  if (!recipient) {
    return (
      <AppShell>
        <div className="flex h-full items-center justify-center">
          <Card className="max-w-lg text-center">
            <CardHeader>
              <UserPlus className="mx-auto h-16 w-16 text-primary" />
              <CardTitle className="mt-4 text-2xl font-headline">
                Add a Care Recipient
              </CardTitle>
              <CardDescription>
                To get started, you first need to add a care recipient to your profile.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/add-recipient">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add a Care Recipient
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  const recipientFullName = `${recipient.firstName} ${recipient.lastName}`;

  return (
    <AppShell>
      {recipient?.isInfant && <AppointmentReminder recipient={recipient} />}
      {recipient && <MedicationReminder recipient={recipient} />}
      <PageHeader title={t('dashboard_title').replace('{recipientName}', recipientFullName)} description={t('dashboard_description')} />
       <div className="grid gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              {t('upcoming_appointments')}
            </CardTitle>
            <div className="flex items-center gap-2">
            <AddAppointmentDialog recipient={recipient}>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <Plus className="h-4 w-4" />
              </Button>
            </AddAppointmentDialog>
            <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            {upcomingAppointments && upcomingAppointments.length > 0 ? (
              <ul className="space-y-3">
                {upcomingAppointments.map((apt) => (
                  <li key={apt.id} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{apt.purpose || t('appointment')}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.timestamp ? new Date(apt.timestamp).toLocaleDateString(language, {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        }) : ''}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t('no_upcoming_appointments')}
              </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              {t('todays_medications')}
            </CardTitle>
             <div className="flex items-center gap-2">
              <AddMedicationDialog recipient={recipient}>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <Plus className="h-4 w-4" />
                </Button>
              </AddMedicationDialog>
              <Pill className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            {todaysMedications && todaysMedications.length > 0 ? (
              <ul className="space-y-3">
                {todaysMedications.map((med) => (
                  <li key={med.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Pill className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{med.name || t('medication')}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} - {med.frequency}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t('no_todays_medications')}
              </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t('recent_activity')}</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {recentNutrition && recentNutrition.length > 0 ? (
              <ul className="space-y-3">
                {recentNutrition.slice(0,2).map((log) => (
                  <li key={log.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Utensils className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{log.foodName || t('food')}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.quantity} {log.unit}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t('no_recent_activity')}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>{t('weekly_nutrition')}</CardTitle>
            <CardDescription>
              {t('weekly_nutrition_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <ResponsiveContainer>
                <BarChart data={nutritionChartData} margin={{ top: 20 }}>
                  <XAxis dataKey="date" tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar
                    dataKey="calories"
                    fill="var(--color-calories)"
                    radius={8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
    </AppShell>
  );
}
