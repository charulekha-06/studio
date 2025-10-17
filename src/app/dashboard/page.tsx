
"use client";

import { AppShell } from "@/components/layout/app-shell";
import {
  Activity,
  Baby,
  Calendar,
  CookingPot,
  Pill,
  PersonStanding,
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
import { useSearchParams } from "next/navigation";
import { CareRecipient, Appointment, Medication, NutritionLog } from "@/lib/types";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit, orderBy } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";

const nutritionChartData = [
  { date: "Mon", calories: 2200 },
  { date: "Tue", calories: 2100 },
  { date: "Wed", calories: 2300 },
  { date: "Thu", calories: 2400 },
  { date: "Fri", calories: 2150 },
  { date: "Sat", calories: 2350 },
  { date: "Sun", calories: 2450 },
];


export default function Dashboard() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "infant";
  const { t, language } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();

  const [recipient, setRecipient] = useState<CareRecipient | null>(null);

  const careRecipientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `caregivers/${user.uid}/careRecipients`), where('type', '==', role), limit(1));
  }, [firestore, user, role]);

  const { data: careRecipientsData } = useCollection<CareRecipient>(careRecipientsQuery);

  useEffect(() => {
    if (careRecipientsData && careRecipientsData.length > 0) {
      setRecipient(careRecipientsData[0]);
    }
  }, [careRecipientsData]);

  const appointmentsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/appointments`),
      where('date', '>', new Date().toISOString()),
      orderBy('date', 'asc'),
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

  const nutritionQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/nutritionRecords`),
      orderBy('date', 'desc'),
      limit(1)
    );
  }, [firestore, user, recipient]);

  const { data: upcomingAppointments } = useCollection<Appointment>(appointmentsQuery);
  const { data: todaysMedications } = useCollection<Medication>(medicationsQuery);
  const { data: recentNutrition } = useCollection<NutritionLog>(nutritionQuery);


  const chartConfig = {
    calories: {
      label: t('calories'),
      color: "hsl(var(--primary))",
    },
  };

  const renderCareContent = () => (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              {t('upcoming_appointments')}
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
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
                      <p className="font-medium">{t(apt.title)}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(apt.date).toLocaleDateString(language, {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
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
            <Pill className="h-4 w-4 text-muted-foreground" />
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
                      <p className="font-medium">{t(med.name)}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} - {med.time}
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
                {recentNutrition.map((log) => (
                  <li key={log.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Utensils className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{t(log.food)}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.calories} {t('calories')}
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
  );
  
  if (!recipient) {
    return <AppShell><div>Loading...</div></AppShell>;
  }

  return (
    <AppShell>
      <PageHeader title={t('dashboard_title').replace('{recipientName}', recipient.name)} description={t('dashboard_description')} />
      {renderCareContent()}
    </AppShell>
  );
}
