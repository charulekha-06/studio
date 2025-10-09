"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { useLanguage } from "@/context/language-context";

export default function FeedingPage() {
  const { t } = useLanguage();
  return (
    <AppShell>
      <PageHeader
        title={t('sidebar_feeding_management')}
        description={t('feeding_management_description')}
      />
      {/* Content for feeding management will go here */}
    </AppShell>
  );
}
