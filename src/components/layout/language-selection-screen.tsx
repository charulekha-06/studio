
'use client';

import { useLanguage } from '@/context/language-context';
import { languages } from '@/locales/languages';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Logo } from '../icons/logo';

interface LanguageSelectionScreenProps {
  onLanguageSelected: () => void;
}

export function LanguageSelectionScreen({ onLanguageSelected }: LanguageSelectionScreenProps) {
  const { setLanguage, language, t } = useLanguage();

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full animate-slide-up-fade-in">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <Logo className="h-16 w-16 mx-auto text-primary" />
            <CardTitle className="text-3xl font-headline mt-4">Welcome to CareNest</CardTitle>
            <CardDescription className="text-lg">Please select your language</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-6">
            <Select onValueChange={setLanguage} value={language}>
              <SelectTrigger className="w-full max-w-xs text-lg h-12">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(languages).map(([key, value]) => (
                  <SelectItem key={key} value={key} className="text-lg">
                    {value.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={onLanguageSelected} size="lg" className="w-full max-w-xs text-lg">
              Continue
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
