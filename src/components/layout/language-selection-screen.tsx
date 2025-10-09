
'use client';

import { useLanguage } from '@/context/language-context';
import { languages } from '@/locales/languages';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Logo } from '../icons/logo';
import { cn } from '@/lib/utils';

interface LanguageSelectionScreenProps {
  onLanguageSelected: () => void;
}

export function LanguageSelectionScreen({ onLanguageSelected }: LanguageSelectionScreenProps) {
  const { setLanguage, language, t } = useLanguage();

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang as keyof typeof languages);
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full animate-slide-up-fade-in">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <Logo className="h-16 w-16 mx-auto text-primary" />
            <CardTitle className="text-3xl font-headline mt-4">Welcome to CareNest</CardTitle>
            <CardDescription className="text-lg mt-2">Please select your language</CardDescription>
            <CardDescription className="text-md text-gray-500">(कृपया अपनी भाषा चुनें)</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-3 px-6 pb-6">
            <div className="grid grid-cols-2 gap-3 w-full">
              {Object.entries(languages).map(([key, value]) => (
                <Button
                  key={key}
                  variant={language === key ? 'default' : 'outline'}
                  size="lg"
                  className="text-lg w-full"
                  onClick={() => handleLanguageSelect(key)}
                >
                  {value.name}
                </Button>
              ))}
            </div>
            <Button onClick={onLanguageSelected} size="lg" className="w-full text-lg mt-4">
              Continue
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
