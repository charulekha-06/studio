
"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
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
import { useLanguage } from "@/context/language-context";
import { Medication, CareRecipient } from "@/lib/types";
import { PlusCircle, UserPlus } from "lucide-react";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query } from "firebase/firestore";
import Link from "next/link";
import { useRecipient } from "@/context/recipient-context";
import { AddMedicationDialog } from "./add-medication-dialog";
import { EditMedicationDialog } from "./edit-medication-dialog";

export default function MedicationsPage() {
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  
  const { selectedRecipient: recipient, isLoading: isLoadingRecipients } = useRecipient();


  const medicationsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/medications`);
  }, [firestore, user, recipient]);
  
  const { data: medications, isLoading } = useCollection<Medication>(medicationsQuery);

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
                To track medications, you first need to add a care recipient to your profile.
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
          title={t('medications_title')}
          description={t('medications_description')}
        >
          <AddMedicationDialog recipient={recipient}>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              {t('add_medication')}
            </Button>
          </AddMedicationDialog>
        </PageHeader>
        <Card>
          <CardHeader>
            <CardTitle>{t('medication_schedule')}</CardTitle>
            <CardDescription>
              {t('medication_schedule_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('recipient')}</TableHead>
                  <TableHead>{t('medication')}</TableHead>
                  <TableHead>{t('dosage')}</TableHead>
                  <TableHead>{t('route')}</TableHead>
                  <TableHead>Time of Day</TableHead>
                  <TableHead>{t('frequency')}</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={7} className="text-center">Loading...</TableCell></TableRow>
                ) : (
                  medications && medications.map((med) => (
                    <TableRow key={med.id}>
                      <TableCell className="font-medium">
                        {`${recipient.firstName} ${recipient.lastName}`}
                      </TableCell>
                      <TableCell>{med.name}</TableCell>
                      <TableCell>{med.dosage}</TableCell>
                      <TableCell>{med.route}</TableCell>
                      <TableCell>{med.timeOfDay}</TableCell>
                      <TableCell>{med.frequency}</TableCell>
                      <TableCell className="text-right">
                        <EditMedicationDialog recipient={recipient} medication={med}>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </EditMedicationDialog>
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
