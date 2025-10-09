'use client';

import { useLanguage } from '@/context/language-context';
import { Logo } from '../icons/logo';

export function SplashScreen() {
  const { t } = useLanguage();
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-background animate-fade-in">
      <Logo className="h-24 w-24 text-primary" />
      <h1 className="mt-6 text-4xl font-headline text-primary">CareNest</h1>
      <p className="mt-2 text-lg text-muted-foreground">{t('splash_subtitle')}</p>
    </div>
  );
}
