"use client";

import { usePathname } from "next/navigation";
import {
  Sidebar,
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

const menuItems = [
  {
    href: "/",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/nutrition",
    icon: Utensils,
    label: "Nutrition",
  },
  {
    href: "/medications",
    icon: Pill,
    label: "Medications",
  },
  {
    href: "/appointments",
    icon: Calendar,
    label: "Appointments",
  },
  {
    href: "/vaccinations",
    icon: ShieldHalf,
    label: "Vaccinations",
  },
  {
    href: "/recommendations",
    icon: Sparkles,
    label: "Recommendations",
  },
];

export function SidebarNav() {
  const pathname = usePathname();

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
                isActive={pathname === item.href}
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
