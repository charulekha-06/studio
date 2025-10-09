'use client';

import { Baby, PersonStanding } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Logo } from '../icons/logo';
import { useLanguage } from '@/context/language-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { languages } from '@/locales/languages';

interface WelcomeScreenProps {
  onSelectRole: (role: 'infant' | 'senior') => void;
}

export function WelcomeScreen({ onSelectRole }: WelcomeScreenProps) {
  const { t, setLanguage, language } = useLanguage();

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-4 bg-gray-50">
       <div className="absolute top-4 right-4">
        <Select onValueChange={setLanguage} value={language}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(languages).map(([key, value]) => (
               <SelectItem key={key} value={key}>{value.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="text-center mb-12 animate-slide-up-fade-in">
        <Logo className="h-20 w-20 mx-auto text-primary" />
        <h1 className="mt-4 text-5xl font-headline text-gray-800">{t('welcome_title')}</h1>
        <p className="mt-2 text-xl text-gray-500">{t('welcome_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card
          className="group text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-slide-up-fade-in"
          style={{ animationDelay: '0.2s' }}
          onClick={() => onSelectRole('infant')}
        >
          <CardHeader>
            <Baby className="mx-auto h-24 w-24 text-secondary group-hover:text-primary transition-colors" />
          </CardHeader>
          <CardContent>
            <CardTitle className="text-2xl font-headline text-gray-700">{t('infant_card_title')}</CardTitle>
            <CardDescription className="mt-2">{t('infant_card_description')}</CardDescription>
            <Button variant="ghost" className="mt-4 text-primary">
              {t('get_started')}
            </Button>
          </CardContent>
        </Card>

        <Card
          className="group text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-slide-up-fade-in"
          style={{ animationDelay: '0.4s' }}
          onClick={() => onSelectRole('senior')}
        >
          <CardHeader>
            <PersonStanding className="mx-auto h-24 w-24 text-secondary group-hover:text-primary transition-colors" />
          </CardHeader>
          <CardContent>
            <CardTitle className="text-2xl font-headline text-gray-700">{t('senior_card_title')}</CardTitle>
            <CardDescription className="mt-2">{t('senior_card_description')}</CardDescription>
            <Button variant="ghost" className="mt-4 text-primary">
              {t('get_started')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
