'use client';

import { Baby, PersonStanding } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Logo } from '../icons/logo';

interface WelcomeScreenProps {
  onSelectRole: (role: 'infant' | 'senior') => void;
}

export function WelcomeScreen({ onSelectRole }: WelcomeScreenProps) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-4 bg-gray-50">
      <div className="text-center mb-12 animate-slide-up-fade-in">
        <Logo className="h-20 w-20 mx-auto text-primary" />
        <h1 className="mt-4 text-5xl font-headline text-gray-800">Welcome to CareNest</h1>
        <p className="mt-2 text-xl text-gray-500">Who are you caring for today?</p>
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
            <CardTitle className="text-2xl font-headline text-gray-700">For Infants</CardTitle>
            <CardDescription className="mt-2">Track feedings, sleep, milestones, and more for your little one.</CardDescription>
            <Button variant="ghost" className="mt-4 text-primary">
              Get Started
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
            <CardTitle className="text-2xl font-headline text-gray-700">For Seniors</CardTitle>
            <CardDescription className="mt-2">Manage medications, appointments, and daily care for your loved ones.</CardDescription>
            <Button variant="ghost" className="mt-4 text-primary">
              Get Started
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
