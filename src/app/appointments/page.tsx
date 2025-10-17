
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
import { Appointment, CareRecipient } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PlusCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function AppointmentsPage() {
  const { t, language } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "infant";
  
  const [recipient, setRecipient] = useState<CareRecipient | null>(null);

  const careRecipientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `caregivers/${user.uid}/careRecipients`), limit(1));
  }, [firestore, user, role]);

  const { data: careRecipientsData, isLoading: isLoadingRecipients } = useCollection<CareRecipient>(careRecipientsQuery);

  useEffect(() => {
    if (careRecipientsData && careRecipientsData.length > 0) {
      setRecipient(careRecipientsData[0]);
    }
  }, [careRecipientsData]);

  const appointmentsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/appointments`);
  }, [firestore, user, recipient]);
  
  const { data: appointments, isLoading } = useCollection<Appointment>(appointmentsQuery);

  if (isLoadingRecipients || !recipient) {
    return <AppShell><div>Loading...</div></AppShell>;
  }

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
                {isLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center">Loading...</TableCell></TableRow>
                ) : (
                  appointments && appointments.map((apt) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-medium">
                        {recipient?.name}
                      </TableCell>
                      <TableCell>{t(apt.title)}</TableCell>
                      <TableCell>{apt.doctor}</TableCell>
                      <TableCell>
                        {new Date(apt.date).toLocaleDateString(language, {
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
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
