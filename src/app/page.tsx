"use client";

import {
  Activity,
  Baby,
  Calendar,
  Pill,
  PersonStanding,
  Utensils,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appointments, medications, nutritionLogs } from "@/lib/data";
import { PageHeader } from "@/components/layout/page-header";

const nutritionChartData = [
  { date: "Mon", calories: 2200 },
  { date: "Tue", calories: 2100 },
  { date: "Wed", calories: 2300 },
  { date: "Thu", calories: 2400 },
  { date: "Fri", calories: 2150 },
  { date: "Sat", calories: 2350 },
  { date: "Sun", calories: 2450 },
];
const chartConfig = {
  calories: {
    label: "Calories",
    color: "hsl(var(--accent))",
  },
};

export default function Dashboard() {
  const upcomingAppointments = appointments
    .filter((a) => a.date > new Date())
    .slice(0, 3);
  const todaysMedications = medications.slice(0, 3);
  const recentNutrition = nutritionLogs.slice(0, 3);

  const renderCareContent = (type: "infant" | "senior") => (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Appointments
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <ul className="space-y-3">
                {upcomingAppointments.map((apt) => (
                  <li key={apt.id} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent/50 text-accent-foreground">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{apt.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.date.toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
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
                No upcoming appointments.
              </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Today's Medications
            </CardTitle>
            <Pill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {todaysMedications.length > 0 ? (
              <ul className="space-y-3">
                {todaysMedications.map((med) => (
                  <li key={med.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent/50 text-accent-foreground">
                      <Pill className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{med.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} - {med.time}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No medications for today.
              </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {recentNutrition.length > 0 ? (
              <ul className="space-y-3">
                {recentNutrition.map((log) => (
                  <li key={log.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent/50 text-accent-foreground">
                      <Utensils className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{log.food}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.calories} calories
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No recent activity.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Nutrition</CardTitle>
          <CardDescription>
            A summary of caloric intake over the last 7 days.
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
                  radius={4}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="A unified view of all care activities." />
      <Tabs defaultValue="infant" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="infant">
            <Baby className="mr-2 h-4 w-4" />
            Infant Care
          </TabsTrigger>
          <TabsTrigger value="senior">
            <PersonStanding className="mr-2 h-4 w-4" />
            Senior Care
          </TabsTrigger>
        </TabsList>
        <TabsContent value="infant" className="mt-6">
          {renderCareContent("infant")}
        </TabsContent>
        <TabsContent value="senior" className="mt-6">
          {renderCareContent("senior")}
        </TabsContent>
      </Tabs>
    </div>
  );
}
