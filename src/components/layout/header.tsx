
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { LogOut, User, Users, Check, PlusCircle, Edit } from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "@/context/language-context";
import { useAuth, useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { doc } from 'firebase/firestore';
import { Caregiver } from "@/lib/types";
import { useRecipient } from "@/context/recipient-context";

export function Header() {
  const { t } = useLanguage();
  const auth = useAuth();
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { recipients, selectedRecipient, setSelectedRecipient, isLoading: isLoadingRecipients } = useRecipient();

  const caregiverDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'caregivers', user.uid);
  }, [firestore, user]);

  const { data: caregiverData } = useDoc<Caregiver>(caregiverDocRef);

  const handleLogout = async () => {
    try {
      if (auth) {
        await auth.signOut();
      }
      router.push("/");
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const displayName = caregiverData?.firstName ? `${caregiverData.firstName} ${caregiverData.lastName || ''}`.trim() : t('header_care_giver');
  const fallback = displayName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <SidebarTrigger className="md:hidden" />
      
      {user && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="shrink-0">
              <Users className="mr-2 h-4 w-4" />
              <span className="truncate max-w-40">
                {selectedRecipient ? `${selectedRecipient.firstName} ${selectedRecipient.lastName}` : "Select Recipient"}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64" align="start">
            <DropdownMenuLabel>Select a Care Recipient</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={selectedRecipient?.id} onValueChange={(id) => setSelectedRecipient(recipients.find(r => r.id === id) || null)}>
              {isLoadingRecipients ? (
                <DropdownMenuItem disabled>Loading...</DropdownMenuItem>
              ) : (
                recipients.map(recipient => (
                  <DropdownMenuRadioItem key={recipient.id} value={recipient.id}>
                     {`${recipient.firstName} ${recipient.lastName}`}
                  </DropdownMenuRadioItem>
                ))
              )}
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
             <DropdownMenuItem asChild>
               <Link href="/edit-recipient">
                <Edit className="mr-2 h-4 w-4" />
                <span>Edit Selected Recipient</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
               <Link href="/add-recipient">
                <PlusCircle className="mr-2 h-4 w-4" />
                <span>Add New Recipient</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      <div className="flex-1" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="relative h-10 w-10 rounded-full"
          >
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" data-ai-hint="person face" />
              <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{displayName}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {auth?.currentUser?.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" />
              <span>{t('header_profile')}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>{t('header_log_out')}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
