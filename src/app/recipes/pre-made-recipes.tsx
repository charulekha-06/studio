
"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLanguage } from "@/context/language-context";
import { PreMadeRecipe, CareRecipient } from "@/lib/types";
import { useEffect, useState } from "react";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";

// This will be replaced by Firestore data in a future step.
const preMadeRecipes: PreMadeRecipe[] = [
  {
    id: "infant-1",
    titleKey: "recipe_infant1_title",
    descriptionKey: "recipe_infant1_description",
    ingredientsKeys: ["recipe_infant1_ing1", "recipe_infant1_ing2"],
    instructionsKeys: ["recipe_infant1_inst1", "recipe_infant1_inst2", "recipe_infant1_inst3"],
    suitabilityKey: "recipe_infant1_suitability",
    patientType: "infant",
  },
  {
    id: "infant-2",
    titleKey: "recipe_infant2_title",
    descriptionKey: "recipe_infant2_description",
    ingredientsKeys: ["recipe_infant2_ing1", "recipe_infant2_ing2", "recipe_infant2_ing3"],
    instructionsKeys: ["recipe_infant2_inst1", "recipe_infant2_inst2", "recipe_infant2_inst3"],
    suitabilityKey: "recipe_infant2_suitability",
    patientType: "infant",
  },
  {
    id: "senior-1",
    titleKey: "recipe_senior1_title",
    descriptionKey: "recipe_senior1_description",
    ingredientsKeys: ["recipe_senior1_ing1", "recipe_senior1_ing2", "recipe_senior1_ing3", "recipe_senior1_ing4"],
    instructionsKeys: ["recipe_senior1_inst1", "recipe_senior1_inst2", "recipe_senior1_inst3"],
    suitabilityKey: "recipe_senior1_suitability",
    patientType: "senior",

  },
  {
    id: "senior-2",
    titleKey: "recipe_senior2_title",
    descriptionKey: "recipe_senior2_description",
    ingredientsKeys: ["recipe_senior2_ing1", "recipe_senior2_ing2", "recipe_senior2_ing3", "recipe_senior2_ing4"],
    instructionsKeys: ["recipe_senior2_inst1", "recipe_senior2_inst2", "recipe_senior2_inst3", "recipe_senior2_inst4"],
    suitabilityKey: "recipe_senior2_suitability",
    patientType: "senior",
  }
];


export function PreMadeRecipes() {
  const { t } = useLanguage();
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

  if (isLoadingRecipients || !recipient) {
    return <div>Loading...</div>;
  }

  const patientType = recipient.isInfant ? "infant" : "senior";
  const recipesToShow = preMadeRecipes.filter(r => r.patientType === patientType);

  return (
    <Accordion type="single" collapsible className="w-full">
      {recipesToShow.map((recipe, index) => (
        <AccordionItem value={`item-${index}`} key={recipe.id}>
          <AccordionTrigger className="font-headline text-lg">{t(recipe.titleKey)}</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <p className="text-muted-foreground">{t(recipe.descriptionKey)}</p>
            
            <Alert>
              <AlertTitle className="font-headline">{t('ingredients')}</AlertTitle>
              <AlertDescription>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {recipe.ingredientsKeys.map((ingKey, i) => <li key={i}>{t(ingKey)}</li>)}
                </ul>
              </AlertDescription>
            </Alert>

            <Alert>
              <AlertTitle className="font-headline">{t('instructions')}</AlertTitle>
              <AlertDescription>
                <ol className="mt-2 list-decimal space-y-2 pl-5">
                  {recipe.instructionsKeys.map((stepKey, i) => <li key={i}>{t(stepKey)}</li>)}
                </ol>
              </AlertDescription>
            </Alert>
            
            <Alert>
              <AlertTitle className="font-headline">{t('suitability')}</AlertTitle>
              <AlertDescription className="mt-2">
                {t(recipe.suitabilityKey)}
              </AlertDescription>
            </Alert>

          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
