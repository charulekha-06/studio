
"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLanguage } from "@/context/language-context";
import { preMadeRecipes } from "@/lib/data";
import { useSearchParams } from "next/navigation";

export function PreMadeRecipes() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "infant";

  const recipesToShow = preMadeRecipes.filter(r => r.patientType === role);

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
