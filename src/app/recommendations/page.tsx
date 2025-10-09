
"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { RecommendationsForm } from "./recommendations-form";
import { useLanguage } from "@/context/language-context";

export default function RecommendationsPage() {
  const { t } = useLanguage();
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title={t('recommendations_title')}
          description={t('recommendations_description')}
        />
        <RecommendationsForm />
      </div>
    </AppShell>
  );
}
