import type { LucideIcon } from "lucide-react";
import {
  LayoutGridIcon,
  UserIcon,
  CalendarDays,
  BadgeDollarSign,
} from "lucide-react";

export type NavItemsType = {
  name: string;
  href: string;
  icon: LucideIcon;
};

export const navItems = (role: string): NavItemsType[] => [
  { name: "Dashboard", href: "/dashboard", icon: LayoutGridIcon },
  { name: "Sessions", href: "/sessions", icon: CalendarDays },
  { name: "Pricing", href: "/pricing", icon: BadgeDollarSign },
  ...(role === "admin"
    ? [{ name: "User", href: "/employees", icon: UserIcon }]
    : []),
];
