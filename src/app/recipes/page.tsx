
"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { useLanguage } from "@/context/language-context";
import { RecipeForm } from "./recipe-form";
import { PreMadeRecipes } from "./pre-made-recipes";
import { Separator } from "@/components/ui/separator";

export default function RecipesPage() {
  const { t } = useLanguage();
  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <PageHeader
            title={t('recipes_title')}
            description={t('recipes_description')}
          />
          <RecipeForm />
        </div>
        <Separator />
        <div>
          <h2 className="text-2xl font-headline mb-1">{t('popular_recipes_title')}</h2>
          <p className="text-muted-foreground mb-6">{t('popular_recipes_description')}</p>
          <PreMadeRecipes />
        </div>
      </div>
    </AppShell>
  );
}
