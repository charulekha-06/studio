"use client";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { RecommendationsForm } from "./recommendations-form";

export default function RecommendationsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title="Personalized Recommendations"
          description="Get AI-powered care suggestions based on your logged data."
        />
        <RecommendationsForm />
      </div>
    </AppShell>
  );
}
