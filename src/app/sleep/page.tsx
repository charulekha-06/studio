"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { useLanguage } from "@/context/language-context";
import { NapScheduler } from "./nap-scheduler";

export default function SleepPage() {
  const { t } = useLanguage();
  return (
    <AppShell>
      <PageHeader
        title={t('sidebar_sleep_management')}
        description={t('sleep_management_description')}
      />
      <NapScheduler />
    </AppShell>
  );
}
