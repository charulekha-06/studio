
'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useFirestore, useUser } from '@/firebase';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Appointment, CareRecipient } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

const appointmentFormSchema = z.object({
  purpose: z.string().min(1, 'Purpose is required.'),
  provider: z.string().min(1, 'Provider is required.'),
  location: z.string().min(1, 'Location is required.'),
  timestamp: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'A valid date and time is required.',
  }),
});

type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

interface EditAppointmentDialogProps {
  children: React.ReactNode;
  recipient: CareRecipient;
  appointment: Appointment;
}

export function EditAppointmentDialog({ children, recipient, appointment }: EditAppointmentDialogProps) {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const { t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      purpose: appointment.purpose || '',
      provider: appointment.provider || '',
      location: appointment.location || '',
      timestamp: appointment.timestamp ? format(new Date(appointment.timestamp), "yyyy-MM-dd'T'HH:mm") : '',
    },
  });

  useEffect(() => {
    if (appointment) {
        form.reset({
            purpose: appointment.purpose || '',
            provider: appointment.provider || '',
            location: appointment.location || '',
            timestamp: appointment.timestamp ? format(new Date(appointment.timestamp), "yyyy-MM-dd'T'HH:mm") : '',
        });
    }
  }, [appointment, form]);


  const handleSubmit = async (data: AppointmentFormValues) => {
    if (!firestore || !user || !recipient || !appointment) {
      setFormError('You must be logged in and have a recipient selected.');
      return;
    }
    setIsSubmitting(true);
    setFormError(null);
    try {
      const appointmentRef = doc(
        firestore,
        `caregivers/${user.uid}/careRecipients/${recipient.id}/appointments/${appointment.id}`
      );
      await setDocumentNonBlocking(appointmentRef, data, { merge: true });
      toast({
        title: 'Appointment Updated',
        description: 'The appointment details have been saved.',
      });
      setIsOpen(false);
    } catch (error: any) {
      setFormError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Appointment</DialogTitle>
          <DialogDescription>
            Update the details for the appointment.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="purpose"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Purpose</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 6-Month Checkup" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="provider"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Doctor / Provider</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Dr. Smith" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., City Hospital" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timestamp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date and Time</FormLabel>
                  <FormControl>
                    <Input type="datetime-local" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {formError && (
              <p className="text-sm font-medium text-destructive">
                {formError}
              </p>
            )}
            <DialogFooter>
               <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
