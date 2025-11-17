'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CareRecipient } from '@/lib/types';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';

interface RecipientContextType {
  recipients: CareRecipient[];
  selectedRecipient: CareRecipient | null;
  setSelectedRecipient: (recipient: CareRecipient | null) => void;
  isLoading: boolean;
}

const RecipientContext = createContext<RecipientContextType | undefined>(undefined);

export const RecipientProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useUser();
  const firestore = useFirestore();
  const [selectedRecipient, setSelectedRecipient] = useState<CareRecipient | null>(null);

  const careRecipientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `caregivers/${user.uid}/careRecipients`));
  }, [firestore, user]);

  const { data: recipients, isLoading } = useCollection<CareRecipient>(careRecipientsQuery);

  useEffect(() => {
    // When recipients load or change, update the selected recipient
    if (recipients && recipients.length > 0) {
      if (!selectedRecipient || !recipients.some(r => r.id === selectedRecipient.id)) {
        // If no recipient is selected, or the selected one is no longer in the list,
        // default to the first one.
        setSelectedRecipient(recipients[0]);
      }
    } else if (!isLoading && (!recipients || recipients.length === 0)) {
        // If loading is finished and there are no recipients, clear the selection.
        setSelectedRecipient(null);
    }
  }, [recipients, isLoading, selectedRecipient]);

  return (
    <RecipientContext.Provider value={{ recipients: recipients || [], selectedRecipient, setSelectedRecipient, isLoading }}>
      {children}
    </RecipientContext.Provider>
  );
};

export const useRecipient = () => {
  const context = useContext(RecipientContext);
  if (context === undefined) {
    throw new Error('useRecipient must be used within a RecipientProvider');
  }
  return context;
};
