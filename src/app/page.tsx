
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
  const [role, setRole] = useState<"infant" | "senior" | null>(null);


  useEffect(() => {
    const timer = setTimeout(() => {
      // If user is loaded and exists, they have already onboarded.
      if (!isUserLoading && user) {
        // Here we assume role is stored somewhere, for now, we'll just need them to re-select.
        // A better approach would be to store the role in Firestore.
        router.push(`/dashboard?role=infant`);
      } else if (!isUserLoading && !user) {
        setStep("language");
      }
    }, 2000); 
    return () => clearTimeout(timer);
  }, [isUserLoading, user, router]);

  useEffect(() => {
    if (user && role) {
      router.push(`/dashboard?role=${role}`);
    }
  }, [user, role, router]);


  const handleLanguageSelected = () => {
    setStep("role");
  };

  const handleSelectRole = (selectedRole: "infant" | "senior") => {
    setRole(selectedRole);
  };
  
  if (isUserLoading || step === "splash") {
    return <SplashScreen />;
  }

  if (!user) {
    if (step === "language") {
      return <LanguageSelectionScreen onLanguageSelected={handleLanguageSelected} />;
    }
    if (step === "role") {
      return <WelcomeScreen onSelectRole={handleSelectRole} />;
    }
  }

  // If user is logged in but role not set, or other edge cases
  if(user && !role) {
     return <WelcomeScreen onSelectRole={handleSelectRole} />;
  }

  return <Loading />;

}
