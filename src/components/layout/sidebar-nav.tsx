
"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Utensils,
  Pill,
  Calendar,
  Sparkles,
  ShieldHalf,
  CookingPot,
  Bed,
  Clock,
  Timer,
  Baby,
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

  const carePages = [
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
  ];

  const sleepMenuItems = [
    { href: '/sleep?role=' + role + '&page=cycles', icon: Clock, label: t('sidebar_track_sleep_wake') },
    { href: '/sleep?role=' + role + '&page=reminders', icon: Timer, label: t('sidebar_set_sleep_reminders') },
  ];

  const feedingMenuItems = [
    { href: '/feeding?role=' + role + '&page=log', icon: Utensils, label: t('sidebar_log_feeding') },
    { href: '/feeding?role='
 + role + '&page=intervals', icon: Timer, label: t('sidebar_set_feeding_intervals') },
  ];

  const isActive = (href: string) => pathname === href.split('?')[0];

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
                isActive={isActive(item.href)}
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
        
        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar_sleep_management')}</SidebarGroupLabel>
          <SidebarMenu>
            {sleepMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel>{t('sidebar_feeding_management')}</SidebarGroupLabel>
          <SidebarMenu>
            {feedingMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t('care_tools')}</SidebarGroupLabel>
          <SidebarMenu>
            {carePages.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.href)}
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
        </SidebarGroup>

      </SidebarContent>
      <SidebarFooter>
      </SidebarFooter>
    </>
  );
}
