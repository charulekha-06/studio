
"use client";

import { useEffect, useState } from "react";
import { SplashScreen } from "@/components/layout/splash-screen";
import { WelcomeScreen } from "@/components/layout/welcome-screen";
import { useRouter } from "next/navigation";
import { LanguageSelectionScreen } from "@/components/layout/language-selection-screen";

type OnboardingStep = "splash" | "language" | "role";

export default function Home() {
  const [step, setStep] = useState<OnboardingStep>("splash");
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep("language");
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  const handleLanguageSelected = () => {
    setStep("role");
  };

  const handleSelectRole = (role: "infant" | "senior") => {
    router.push(`/dashboard?role=${role}`);
  };

  if (step === "splash") {
    return <SplashScreen />;
  }

  if (step === "language") {
    return <LanguageSelectionScreen onLanguageSelected={handleLanguageSelected} />;
  }
  
  return <WelcomeScreen onSelectRole={handleSelectRole} />;
}
