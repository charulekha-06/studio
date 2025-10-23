
'use client';

import { Baby, PersonStanding } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Logo } from '../icons/logo';
import { useLanguage } from '@/context/language-context';

interface WelcomeScreenProps {
  onSelectRole: (role: 'infant' | 'senior' | 'both') => void;
}

export function WelcomeScreen({ onSelectRole }: WelcomeScreenProps) {
  const { t } = useLanguage();

  const handleRoleSelection = (role: 'infant' | 'senior' | 'both') => {
    onSelectRole(role);
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 p-4 md:py-12">
      <div className="text-center mb-12 animate-slide-up-fade-in">
        <Logo className="h-20 w-20 mx-auto text-primary" />
        <h1 className="mt-4 text-5xl font-headline text-gray-800">{t('welcome_title')}</h1>
        <p className="mt-2 text-xl text-gray-500">{t('welcome_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <Card
          className="group text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-slide-up-fade-in"
          style={{ animationDelay: '0.2s' }}
          onClick={() => handleRoleSelection('infant')}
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
          onClick={() => handleRoleSelection('senior')}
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
        
        <Card
          className="group text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-slide-up-fade-in"
          style={{ animationDelay: '0.6s' }}
          onClick={() => handleRoleSelection('both')}
        >
          <CardHeader>
            <div className="relative mx-auto h-24 w-24">
               <Baby className="absolute -left-2 top-0 h-24 w-24 text-secondary group-hover:text-primary transition-colors" />
               <PersonStanding className="absolute -right-2 top-0 h-24 w-24 text-secondary group-hover:text-primary transition-colors" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="text-2xl font-headline text-gray-700">{t('infant_and_senior_card_title')}</CardTitle>
            <CardDescription className="mt-2">{t('infant_and_senior_card_description')}</CardDescription>
            <Button variant="ghost" className="mt-4 text-primary">
              {t('get_started')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
