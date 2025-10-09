
"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { useLanguage } from "@/context/language-context";
import { RecipeForm } from "./recipe-form";

export default function RecipesPage() {
  const { t } = useLanguage();
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title={t('recipes_title')}
          description={t('recipes_description')}
        />
        <RecipeForm />
      </div>
    </AppShell>
  );
}
