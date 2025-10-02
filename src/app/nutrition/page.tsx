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
import { nutritionLogs } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function NutritionPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title="Nutrition"
          description="Log and monitor food intake and dietary schedules."
        >
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Entry
          </Button>
        </PageHeader>
        <Card>
          <CardHeader>
            <CardTitle>Nutrition Log</CardTitle>
            <CardDescription>
              A history of all logged meals and food intake.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Food</TableHead>
                  <TableHead>Calories</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nutritionLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">
                      {log.recipientId === "1" ? "Baby Leo" : "Grandma May"}
                    </TableCell>
                    <TableCell>{log.food}</TableCell>
                    <TableCell>{log.calories}</TableCell>
                    <TableCell>
                      {log.date.toLocaleDateString("en-US", {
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
