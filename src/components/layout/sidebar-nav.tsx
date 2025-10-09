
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
  CookingPot,
} from "lucide-react";
import Link from "next/link";
import { Logo } from "../icons/logo";
import { useLanguage } from "@/context/language-context";

export function SidebarNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const role = searchParams.get('role');
  const { t } = useLanguage();

  const menuItems = [
    {
      href: `/dashboard?role=${role}`,
      icon: LayoutDashboard,
      label: t('sidebar_dashboard'),
    },
    {
      href: `/nutrition?role=${role}`,
      icon: Utensils,
      label: t('sidebar_nutrition'),
    },
    {
      href: `/medications?role=${role}`,
      icon: Pill,
      label: t('sidebar_medications'),
    },
    {
      href: `/appointments?role=${role}`,
      icon: Calendar,
      label: t('sidebar_appointments'),
    },
    {
      href: `/vaccinations?role=${role}`,
      icon: ShieldHalf,
      label: t('sidebar_vaccinations'),
    },
    {
      href: `/recommendations?role=${role}`,
      icon: Sparkles,
      label: t('sidebar_recommendations'),
    },
    {
      href: `/recipes?role=${role}`,
      icon: CookingPot,
      label: t('sidebar_recipes'),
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
