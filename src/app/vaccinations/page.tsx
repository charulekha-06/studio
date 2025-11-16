
"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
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
import { useLanguage } from "@/context/language-context";
import { Vaccination, CareRecipient } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PlusCircle, UserPlus } from "lucide-react";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function VaccinationsPage() {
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

  const vaccinationsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/vaccinations`);
  }, [firestore, user, recipient]);
  
  const { data: vaccinations, isLoading } = useCollection<Vaccination>(vaccinationsQuery);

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
                To track vaccinations, you first need to add a care recipient to your profile.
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
          title={t('vaccinations_title')}
          description={t('vaccinations_description')}
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('add_record')}
          </Button>
        </PageHeader>
        <Card>
          <CardHeader>
            <CardTitle>{t('vaccination_history')}</CardTitle>
            <CardDescription>
              {t('vaccination_history_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('recipient')}</TableHead>
                  <TableHead>{t('vaccine')}</TableHead>
                  <TableHead>{t('date')}</TableHead>
                  <TableHead>Next Due</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={4} className="text-center">Loading...</TableCell></TableRow>
                ) : (
                  vaccinations && vaccinations.map((vac) => (
                    <TableRow key={vac.id}>
                      <TableCell className="font-medium">
                        {`${recipient.firstName} ${recipient.lastName}`}
                      </TableCell>
                      <TableCell>{vac.name}</TableCell>
                      <TableCell>
                        {vac.dateAdministered && new Date(vac.dateAdministered).toLocaleDateString(language, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </TableCell>
                      <TableCell>
                        {vac.nextDueDate ? new Date(vac.nextDueDate).toLocaleDateString(language, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }) : 'N/A'}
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
