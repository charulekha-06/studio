"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Utensils,
  Pill,
  Calendar,
  Sparkles,
  ShieldHalf,
} from "lucide-react";
import Link from "next/link";
import { Logo } from "../icons/logo";

export function SidebarNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const role = searchParams.get('role');

  const menuItems = [
    {
      href: `/dashboard?role=${role}`,
      icon: LayoutDashboard,
      label: "Dashboard",
    },
    {
      href: `/nutrition?role=${role}`,
      icon: Utensils,
      label: "Nutrition",
    },
    {
      href: `/medications?role=${role}`,
      icon: Pill,
      label: "Medications",
    },
    {
      href: `/appointments?role=${role}`,
      icon: Calendar,
      label: "Appointments",
    },
    {
      href: `/vaccinations?role=${role}`,
      icon: ShieldHalf,
      label: "Vaccinations",
    },
    {
      href: `/recommendations?role=${role}`,
      icon: Sparkles,
      label: "Recommendations",
    },
  ];


  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Logo />
          <span className="text-xl font-headline group-data-[collapsible=icon]:hidden">
            CareNest
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href.split('?')[0]}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
      </SidebarFooter>
    </>
  );
}
