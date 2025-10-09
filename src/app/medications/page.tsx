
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
import { medications } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function MedicationsPage() {
  const { t } = useLanguage();
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title={t('medications_title')}
          description={t('medications_description')}
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('add_medication')}
          </Button>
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
                  <TableHead>{t('time')}</TableHead>
                  <TableHead>{t('frequency')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {medications.map((med) => (
                  <TableRow key={med.id}>
                    <TableCell className="font-medium">
                      {med.recipientId === "1" ? "Baby Leo" : "Grandma May"}
                    </TableCell>
                    <TableCell>{t(med.name)}</TableCell>
                    <TableCell>{med.dosage}</TableCell>
                    <TableCell>{med.time}</TableCell>
                    <TableCell>{med.frequency}</TableCell>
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
