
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
import { generateRecipes } from "./actions";
import { useEffect, useState } from "react";
import { RecipeSuggestionsOutput } from "@/ai/flows/recipe-suggestions";
import { CookingPot, Loader2, Sparkles, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLanguage } from "@/context/language-context";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { CareRecipient } from "@/lib/types";
import { collection, query, limit } from "firebase/firestore";

export const recipeSchema = z.object({
  patientType: z.enum(["infant", "senior"]),
  ingredients: z.string().min(3, "Please provide some ingredients."),
});

export function RecipeForm() {
  const [result, setResult] = useState<RecipeSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const [recipient, setRecipient] = useState<CareRecipient | null>(null);

  const careRecipientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `caregivers/${user.uid}/careRecipients`), limit(1));
  }, [firestore, user]);

  const { data: careRecipientsData, isLoading: isLoadingRecipients } = useCollection<CareRecipient>(careRecipientsQuery);

   const form = useForm<z.infer<typeof recipeSchema>>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      patientType: "infant",
      ingredients: "",
    },
  });

  useEffect(() => {
    if (careRecipientsData && careRecipientsData.length > 0) {
      const currentRecipient = careRecipientsData[0];
      setRecipient(currentRecipient);
      form.setValue("patientType", currentRecipient.isInfant ? "infant" : "senior");
    }
  }, [careRecipientsData, form]);

  async function onSubmit(values: z.infer<typeof recipeSchema>) {
    setIsLoading(true);
    setResult(null);

    const response = await generateRecipes(values);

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
  
  if (isLoadingRecipients) {
    return <div>Loading form...</div>
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle>{t('recipe_details')}</CardTitle>
              <CardDescription>{t('recipe_details_description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="patientType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('patient_type')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                name="ingredients"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('ingredients')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('ingredients_placeholder')}
                        rows={5}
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
                {t('generate_recipes')}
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
              <p className="mt-4 text-muted-foreground">{t('generating_recipes')}</p>
            </div>
          </div>
        )}
        {result ? (
          <Card className="bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                {t('recipe_ideas')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {result.recipes.map((recipe, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="font-headline text-lg">{recipe.title}</AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <p className="text-muted-foreground">{recipe.description}</p>
                      
                      <Alert>
                        <AlertTitle className="font-headline">{t('ingredients')}</AlertTitle>
                        <AlertDescription>
                          <ul className="mt-2 list-disc space-y-1 pl-5">
                            {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                          </ul>
                        </AlertDescription>
                      </Alert>

                      <Alert>
                        <AlertTitle className="font-headline">{t('instructions')}</AlertTitle>
                        <AlertDescription>
                          <ol className="mt-2 list-decimal space-y-2 pl-5">
                            {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
                          </ol>
                        </AlertDescription>
                      </Alert>
                      
                      <Alert>
                        <AlertTitle className="font-headline">{t('suitability')}</AlertTitle>
                        <AlertDescription className="mt-2">
                          {recipe.suitability}
                        </AlertDescription>
                      </Alert>

                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ) : (
          !isLoading && (
            <div className="flex h-full min-h-[500px] items-center justify-center rounded-lg border border-dashed">
              <div className="text-center text-muted-foreground">
                <CookingPot className="mx-auto h-12 w-12 " />
                <p className="mt-4">{t('your_recipes_will_appear_here')}</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
