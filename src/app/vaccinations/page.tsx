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
import { vaccinations } from "@/lib/data";
import { cn } from "@/lib/utils";
import { PlusCircle } from "lucide-react";

export default function VaccinationsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title="Vaccinations"
          description="Log and track vaccination records."
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Record
          </Button>
        </PageHeader>
        <Card>
          <CardHeader>
            <CardTitle>Vaccination History</CardTitle>
            <CardDescription>
              A log of all administered and upcoming vaccinations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Vaccine</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vaccinations.map((vac) => (
                  <TableRow key={vac.id}>
                    <TableCell className="font-medium">
                      {vac.recipientId === "1" ? "Baby Leo" : "Grandma May"}
                    </TableCell>
                    <TableCell>{vac.name}</TableCell>
                    <TableCell>
                      {vac.date.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={vac.status === "due" ? "default" : "secondary"}
                        className={cn({
                          "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300": vac.status === "administered",
                          "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300": vac.status === "due",
                        })}
                      >
                        {vac.status}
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
