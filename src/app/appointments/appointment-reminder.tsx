
'use client';

import { useEffect, useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Appointment, CareRecipient } from '@/lib/types';
import { addHours, isBefore, isAfter } from 'date-fns';

interface AppointmentReminderProps {
  recipient: CareRecipient;
}

const REMINDER_INTERVAL = 30 * 60 * 1000; // 30 minutes

export function AppointmentReminder({ recipient }: AppointmentReminderProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [upcomingAppointment, setUpcomingAppointment] = useState<Appointment | null>(null);
  const [isReminderOpen, setIsReminderOpen] = useState(false);

  const appointmentsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    const now = new Date();
    const aDayFromNow = addHours(now, 24);
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/appointments`),
      where('timestamp', '>', now.toISOString()),
      where('timestamp', '<=', aDayFromNow.toISOString())
    );
  }, [firestore, user, recipient]);

  const { data: appointments } = useCollection<Appointment>(appointmentsQuery);

  useEffect(() => {
    const checkAppointments = () => {
      if (appointments && appointments.length > 0) {
        const appointmentToShow = appointments[0];

        // Check local storage if this reminder was already dismissed
        const dismissedReminders = JSON.parse(localStorage.getItem('dismissedReminders') || '{}');
        if (dismissedReminders[appointmentToShow.id]) {
          return; // Already dismissed
        }
        
        // Check if it's time to show the reminder again
        const lastShown = localStorage.getItem(`reminder_last_shown_${appointmentToShow.id}`);
        if(lastShown && (new Date().getTime() - Number(lastShown)) < REMINDER_INTERVAL) {
          return; // Not time yet
        }
        
        if(appointmentToShow.timestamp) {
            const appointmentTime = new Date(appointmentToShow.timestamp);
            if (isAfter(new Date(), appointmentTime)) return;
        }

        setUpcomingAppointment(appointmentToShow);
        setIsReminderOpen(true);
        localStorage.setItem(`reminder_last_shown_${appointmentToShow.id}`, new Date().getTime().toString());
      }
    }

    checkAppointments(); // Initial check
    const interval = setInterval(checkAppointments, REMINDER_INTERVAL); // Re-check periodically

    return () => clearInterval(interval);

  }, [appointments]);

  const handleDismissReminder = () => {
    if (upcomingAppointment) {
      const dismissedReminders = JSON.parse(localStorage.getItem('dismissedReminders') || '{}');
      dismissedReminders[upcomingAppointment.id] = true;
      localStorage.setItem('dismissedReminders', JSON.stringify(dismissedReminders));
      localStorage.removeItem(`reminder_last_shown_${upcomingAppointment.id}`);
    }
    setIsReminderOpen(false);
    setUpcomingAppointment(null);
  };
  
  if (!isReminderOpen || !upcomingAppointment) {
    return null;
  }

  return (
    <AlertDialog open={isReminderOpen} onOpenChange={setIsReminderOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Appointment Reminder</AlertDialogTitle>
          <AlertDialogDescription>
            You have an upcoming appointment for {recipient.firstName} tomorrow.
            <br />
            <strong>Purpose:</strong> {upcomingAppointment.purpose}
            <br />
            <strong>Time:</strong> {upcomingAppointment.timestamp && new Date(upcomingAppointment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={handleDismissReminder}>Okay</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
