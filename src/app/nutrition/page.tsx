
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
import { nutritionLogs } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function NutritionPage() {
  const { t, language } = useLanguage();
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
                {nutritionLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">
                      {log.recipientId === "1" ? "Baby Leo" : "Grandma May"}
                    </TableCell>
                    <TableCell>{t(log.food)}</TableCell>
                    <TableCell>{log.calories}</TableCell>
                    <TableCell>
                      {log.date.toLocaleDateString(language, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell>{log.time}</TableCell>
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
