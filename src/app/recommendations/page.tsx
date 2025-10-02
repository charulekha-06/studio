import { PageHeader } from "@/components/layout/page-header";
import { RecommendationsForm } from "./recommendations-form";

export default function RecommendationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Personalized Recommendations"
        description="Get AI-powered care suggestions based on your logged data."
      />
      <RecommendationsForm />
    </div>
  );
}
