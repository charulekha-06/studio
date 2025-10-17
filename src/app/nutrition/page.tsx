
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
import { NutritionLog, CareRecipient } from "@/lib/types";
import { PlusCircle } from "lucide-react";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";


export default function NutritionPage() {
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

  const nutritionQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    return collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/nutritionRecords`);
  }, [firestore, user, recipient]);
  
  const { data: nutritionLogs, isLoading } = useCollection<NutritionLog>(nutritionQuery);

  if (isLoadingRecipients || !recipient) {
    return <AppShell><div>Loading...</div></AppShell>;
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
                  <TableHead>{t('calories')}</TableHead>
                  <TableHead>{t('date')}</TableHead>
                  <TableHead>{t('time')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center">Loading...</TableCell></TableRow>
                ) : (
                  nutritionLogs && nutritionLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">
                        {recipient?.name}
                      </TableCell>
                      <TableCell>{t(log.food)}</TableCell>
                      <TableCell>{log.calories}</TableCell>
                      <TableCell>
                        {new Date(log.date).toLocaleDateString(language, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </TableCell>
                      <TableCell>{log.time}</TableCell>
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
