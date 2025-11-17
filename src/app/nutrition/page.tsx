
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
import { NutritionRecord, CareRecipient } from "@/lib/types";
import { PlusCircle, UserPlus } from "lucide-react";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function NutritionPage() {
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

  const nutritionQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/nutritionRecords`);
  }, [firestore, user, recipient]);
  
  const { data: nutritionLogs, isLoading } = useCollection<NutritionRecord>(nutritionQuery);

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
                To track nutrition, you first need to add a care recipient to your profile.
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
          title={t('nutrition_title')}
          description={t('nutrition_description')}
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('add_entry')}
          </Button>
        </PageHeader>
        <Card>
          <CardHeader>
            <CardTitle>{t('nutrition_log')}</CardTitle>
            <CardDescription>
              {t('nutrition_log_description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('recipient')}</TableHead>
                  <TableHead>{t('food')}</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>{t('date')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center">Loading...</TableCell></TableRow>
                ) : (
                  nutritionLogs && nutritionLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">
                        {`${recipient.firstName} ${recipient.lastName}`}
                      </TableCell>
                      <TableCell>{log.foodName}</TableCell>
                      <TableCell>{log.quantity} {log.unit}</TableCell>
                      <TableCell>
                        {log.timestamp && new Date(log.timestamp).toLocaleDateString(language, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: 'numeric',
                          minute: 'numeric'
                        })}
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
