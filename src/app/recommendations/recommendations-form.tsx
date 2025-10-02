"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { generateSuggestions, recommendationsSchema } from "./actions";
import { useState } from "react";
import { PersonalizedCareSuggestionsOutput } from "@/ai/flows/personalized-care-suggestions";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function RecommendationsForm() {
  const [result, setResult] =
    useState<PersonalizedCareSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof recommendationsSchema>>({
    resolver: zodResolver(recommendationsSchema),
    defaultValues: {
      patientType: "infant",
      nutritionData: "Baby is on formula milk, 5oz every 3-4 hours. Started rice cereal once a day.",
      medicationData: "Daily vitamin D drops (400 IU).",
      appointmentData: "6-month checkup scheduled for next week.",
      vaccinationData: "Up to date with 4-month shots. 6-month shots are next.",
      carePlanGoals: "Ensure healthy growth and weight gain. Monitor for any signs of allergies.",
    },
  });

  async function onSubmit(values: z.infer<typeof recommendationsSchema>) {
    setIsLoading(true);
    setResult(null);

    const response = await generateSuggestions(values);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error,
      });
    }

    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle>Care Details</CardTitle>
              <CardDescription>
                Fill in the details below to receive personalized suggestions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="patientType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select patient type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="infant">Infant</SelectItem>
                        <SelectItem value="senior">Senior</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nutritionData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nutrition Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Logged food intake, dietary restrictions..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="medicationData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Medication Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Logged medications, dosage, timing..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="appointmentData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Appointment Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Upcoming appointments, doctor's notes..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vaccinationData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vaccination Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Vaccination history, upcoming shots..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="carePlanGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Care Plan Goals</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Improve mobility, manage blood sugar..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate Suggestions
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
      <div className="space-y-6">
        {isLoading && (
          <div className="flex h-full min-h-[500px] items-center justify-center rounded-lg border border-dashed">
            <div className="text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Generating recommendations...
              </p>
            </div>
          </div>
        )}
        {result ? (
          <Card className="bg-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                AI-Powered Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTitle className="font-headline">Suggestions</AlertTitle>
                <AlertDescription>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    {result.suggestions.map((suggestion, index) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertTitle className="font-headline">Rationale</AlertTitle>
                <AlertDescription className="mt-2">
                  {result.rationale}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        ) : (
          !isLoading && (
            <div className="flex h-full min-h-[500px] items-center justify-center rounded-lg border border-dashed">
              <div className="text-center text-muted-foreground">
                <Sparkles className="mx-auto h-12 w-12 " />
                <p className="mt-4">
                  Your personalized suggestions will appear here.
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
