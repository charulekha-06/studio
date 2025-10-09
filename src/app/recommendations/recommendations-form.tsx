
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
import { generateSuggestions } from "./actions";
import { useState } from "react";
import { PersonalizedCareSuggestionsOutput } from "@/ai/flows/personalized-care-suggestions";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLanguage } from "@/context/language-context";

export const recommendationsSchema = z.object({
  patientType: z.enum(["infant", "senior"]),
  nutritionData: z.string().min(10, "Please provide more details on nutrition."),
  medicationData: z
    .string()
    .min(10, "Please provide more details on medications."),
  appointmentData: z
    .string()
    .min(10, "Please provide more details on appointments."),
  vaccinationData: z
    .string()
    .min(10, "Please provide more details on vaccinations."),
  carePlanGoals: z
    .string()
    .min(10, "Please describe the care plan goals in more detail."),
});


export function RecommendationsForm() {
  const [result, setResult] =
    useState<PersonalizedCareSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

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
        title: t('toast_error_title'),
        description: t(response.error || 'toast_error_description'),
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
              <CardTitle>{t('care_details')}</CardTitle>
              <CardDescription>
                {t('care_details_description')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="patientType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('patient_type')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_patient_type')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="infant">{t('infant')}</SelectItem>
                        <SelectItem value="senior">{t('senior')}</SelectItem>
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
                    <FormLabel>{t('nutrition_data')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('nutrition_data_placeholder')}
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
                    <FormLabel>{t('medication_data')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('medication_data_placeholder')}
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
                    <FormLabel>{t('appointment_data')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('appointment_data_placeholder')}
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
                    <FormLabel>{t('vaccination_data')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('vaccination_data_placeholder')}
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
                    <FormLabel>{t('care_plan_goals')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('care_plan_goals_placeholder')}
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
                {t('generate_suggestions')}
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
                {t('generating_recommendations')}
              </p>
            </div>
          </div>
        )}
        {result ? (
          <Card className="bg-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                {t('ai_powered_suggestions')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTitle className="font-headline">{t('suggestions')}</AlertTitle>
                <AlertDescription>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    {result.suggestions.map((suggestion, index) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertTitle className="font-headline">{t('rationale')}</AlertTitle>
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
                  {t('your_personalized_suggestions')}
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
