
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
import { appointments, medications, nutritionLogs, careRecipients } from "@/lib/data";
import { PageHeader } from "@/components/layout/page-header";
import { useSearchParams } from "next/navigation";
import { CareRecipient } from "@/lib/types";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

  const recipient = careRecipients.find(r => r.type === role) as CareRecipient;

  const upcomingAppointments = appointments
    .filter((a) => a.recipientId === recipient.id && a.date > new Date())
    .slice(0, 2);
  const todaysMedications = medications.filter(m => m.recipientId === recipient.id).slice(0, 2);
  const recentNutrition = nutritionLogs.filter(n => n.recipientId === recipient.id).slice(0, 1);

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
            {upcomingAppointments.length > 0 ? (
              <ul className="space-y-3">
                {upcomingAppointments.map((apt) => (
                  <li key={apt.id} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{t(apt.title)}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.date.toLocaleDateString(language, {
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
            {todaysMedications.length > 0 ? (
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
            {recentNutrition.length > 0 ? (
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

       <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
        <Card className="flex flex-col">
          <CardHeader>
             <div className="flex items-center gap-2">
              <CookingPot className="h-6 w-6 text-primary" />
              <CardTitle>{t('try_new_recipes')}</CardTitle>
            </div>
            <CardDescription>
              {t('try_new_recipes_description')}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col items-center justify-center text-center">
            <p className="mb-4 text-muted-foreground">{t('discover_recipes_prompt')}</p>
            <Button asChild>
              <Link href={`/recipes?role=${role}`}>{t('find_recipes')}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <AppShell>
      <PageHeader title={t('dashboard_title').replace('{recipientName}', recipient.name)} description={t('dashboard_description')} />
      {renderCareContent()}
    </AppShell>
  );
}
