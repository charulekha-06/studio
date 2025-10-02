"use client";

import { useEffect, useState } from "react";
import { SplashScreen } from "@/components/layout/splash-screen";
import { WelcomeScreen } from "@/components/layout/welcome-screen";
import { useRouter } from "next/navigation";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  const handleSelectRole = (role: "infant" | "senior") => {
    router.push(`/dashboard?role=${role}`);
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  return <WelcomeScreen onSelectRole={handleSelectRole} />;
}
