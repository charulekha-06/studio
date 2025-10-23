
"use client";

import { useEffect, useState } from "react";
import { SplashScreen } from "@/components/layout/splash-screen";
import { WelcomeScreen } from "@/components/layout/welcome-screen";
import { useRouter } from "next/navigation";
import { LanguageSelectionScreen } from "@/components/layout/language-selection-screen";
import { useUser } from "@/firebase";
import Loading from "./loading";

type OnboardingStep = "splash" | "language" | "role";

export default function Home() {
  const [step, setStep] = useState<OnboardingStep>("splash");
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isUserLoading) {
        // Still loading, wait.
        return;
      }

      if (user) {
        // If user is logged in, they have already onboarded.
        router.push(`/dashboard`);
      } else {
        // If no user, start the onboarding flow.
        setStep("language");
      }
    }, 2000); // Splash screen duration

    return () => clearTimeout(timer);
  }, [isUserLoading, user, router]);

  const handleLanguageSelected = () => {
    setStep("role");
  };

  const handleSelectRole = (selectedRole: "infant" | "senior" | "both") => {
    router.push(`/login`);
  };
  
  if (isUserLoading || step === "splash") {
    return <SplashScreen />;
  }
  
  if (step === "language") {
    return <LanguageSelectionScreen onLanguageSelected={handleLanguageSelected} />;
  }

  if (step === "role") {
    return <WelcomeScreen onSelectRole={handleSelectRole} />;
  }

  // Fallback loading state
  return <Loading />;
}
