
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
import { Medication, CareRecipient } from '@/lib/types';
import { format, isBefore, isAfter } from 'date-fns';

interface MedicationReminderProps {
  recipient: CareRecipient;
}

const REMINDER_INTERVAL = 30 * 60 * 1000; // 30 minutes

export function MedicationReminder({ recipient }: MedicationReminderProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [medsToRemind, setMedsToRemind] = useState<Medication[]>([]);
  const [isReminderOpen, setIsReminderOpen] = useState(false);

  // Determine if it's currently "Day" (6 AM - 6 PM) or "Night"
  const getCurrentTimeOfDay = (): 'Day' | 'Night' => {
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18 ? 'Day' : 'Night';
  };

  const medicationsQuery = useMemoFirebase(() => {
    if (!user || !recipient) return null;
    const timeOfDay = getCurrentTimeOfDay();
    
    return query(
      collection(firestore, `caregivers/${user.uid}/careRecipients/${recipient.id}/medications`),
      where('timeOfDay', 'in', [timeOfDay, 'Any'])
    );
  }, [firestore, user, recipient]);

  const { data: medications } = useCollection<Medication>(medicationsQuery);

  useEffect(() => {
    const checkMedications = () => {
      const timeOfDay = getCurrentTimeOfDay();
      if (medications && medications.length > 0) {
        const todayStr = format(new Date(), 'yyyy-MM-dd');
        const dismissedReminders = JSON.parse(localStorage.getItem('dismissedMedReminders') || '{}');

        const medsNeedingReminder = medications.filter(med => {
          const reminderId = `${todayStr}-${med.id}`;
          // Don't show if already dismissed for the current day
          if(dismissedReminders[reminderId]) {
            return false;
          }
          // Check if it's time to show again based on interval
          const lastShownKey = `med_reminder_last_shown_${reminderId}`;
          const lastShown = localStorage.getItem(lastShownKey);
          if (lastShown && (new Date().getTime() - Number(lastShown)) < REMINDER_INTERVAL) {
            return false;
          }

          return true;
        });
        
        if (medsNeedingReminder.length > 0) {
            setMedsToRemind(medsNeedingReminder);
            setIsReminderOpen(true);
            // Mark as shown for the interval
            medsNeedingReminder.forEach(med => {
                const reminderId = `${todayStr}-${med.id}`;
                localStorage.setItem(`med_reminder_last_shown_${reminderId}`, new Date().getTime().toString());
            })
        }
      }
    }

    checkMedications(); // Initial check
    const interval = setInterval(checkMedications, REMINDER_INTERVAL); 

    return () => clearInterval(interval);

  }, [medications]);

  const handleDismissReminder = () => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    const dismissedReminders = JSON.parse(localStorage.getItem('dismissedMedReminders') || '{}');

    medsToRemind.forEach(med => {
      const reminderId = `${todayStr}-${med.id}`;
      dismissedReminders[reminderId] = true;
      localStorage.removeItem(`med_reminder_last_shown_${reminderId}`);
    });

    localStorage.setItem('dismissedMedReminders', JSON.stringify(dismissedReminders));
    setIsReminderOpen(false);
    setMedsToRemind([]);
  };
  
  if (!isReminderOpen || medsToRemind.length === 0) {
    return null;
  }

  return (
    <AlertDialog open={isReminderOpen} onOpenChange={setIsReminderOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Medication Reminder</AlertDialogTitle>
          <AlertDialogDescription>
            It's time to administer the following medication(s) for {recipient.firstName}:
            <ul className="mt-2 list-disc pl-5 space-y-1">
            {medsToRemind.map(med => (
                 <li key={med.id}>
                    <strong>{med.name}:</strong> {med.dosage} - {med.frequency}
                 </li>
            ))}
            </ul>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={handleDismissReminder}>Okay</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
