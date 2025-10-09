
"use client";
import { PageHeader } from "@/components/layout/page-header";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { appointments } from "@/lib/data";
import { cn } from "@/lib/utils";
import { PlusCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function AppointmentsPage() {
  const { t, language } = useLanguage();
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title={t('appointments_title')}
          description={t('appointments_description')}
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('schedule_new')}
          </Button>
        </PageHeader>
        <Card>
          <CardHeader>
            <CardTitle>{t('appointment_list')}</CardTitle>
            <CardDescription>
              {t('appointment_list_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('recipient')}</TableHead>
                  <TableHead>{t('appointment')}</TableHead>
                  <TableHead>{t('doctor')}</TableHead>
                  <TableHead>{t('date')}</TableHead>
                  <TableHead>{t('status')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((apt) => (
                  <TableRow key={apt.id}>
                    <TableCell className="font-medium">
                      {apt.recipientId === "1" ? "Baby Leo" : "Grandma May"}
                    </TableCell>
                    <TableCell>{t(apt.title)}</TableCell>
                    <TableCell>{apt.doctor}</TableCell>
                    <TableCell>
                      {apt.date.toLocaleDateString(language, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={apt.status === "scheduled" ? "default" : "secondary"}
                        className={cn({
                          "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300": apt.status === "completed",
                          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300": apt.status === "scheduled",
                          "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300": apt.status === "canceled",
                        })}
                      >
                        {apt.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
