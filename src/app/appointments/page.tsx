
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
import { PlusCircle, UserPlus } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AddAppointmentDialog } from "./add-appointment-dialog";
import { EditAppointmentDialog } from "./edit-appointment-dialog";

export default function AppointmentsPage() {
  const { t, language } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  
  const [recipient, setRecipient] = useState<CareRecipient | null>(null);

  const careRecipientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `caregivers/${user.uid}/careRecipients`), limit(1));
  }, [firestore, user]);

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
                To track appointments, you first need to add a care recipient to your profile.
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


  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title={t('appointments_title')}
          description={t('appointments_description')}
        >
          <AddAppointmentDialog recipient={recipient}>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              {t('schedule_new')}
            </Button>
          </AddAppointmentDialog>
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
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={6} className="text-center">Loading...</TableCell></TableRow>
                ) : (
                  appointments && appointments.map((apt) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-medium">
                        {`${recipient.firstName} ${recipient.lastName}`}
                      </TableCell>
                      <TableCell>{apt.purpose}</TableCell>
                      <TableCell>{apt.provider}</TableCell>
                      <TableCell>
                        {apt.timestamp && new Date(apt.timestamp).toLocaleString(language, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={"secondary"}
                          className={cn({
                            "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300": apt.notes === "completed",
                            "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300": apt.notes === "scheduled",
                            "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300": apt.notes === "canceled",
                          })}
                        >
                          {apt.notes}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <EditAppointmentDialog recipient={recipient} appointment={apt}>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </EditAppointmentDialog>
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
