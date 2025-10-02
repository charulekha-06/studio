"use client";

import { SidebarProvider, Sidebar } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Header } from "@/components/layout/header";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <div className="flex-1 flex flex-col min-h-0">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-background/95 overflow-y-auto">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
