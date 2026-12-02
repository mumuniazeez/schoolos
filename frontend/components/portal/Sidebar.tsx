"use client";
import { useAuthContext } from "@/contexts/AuthProvider";
import { Button } from "../ui/button";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  Church,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  LucideIcon,
  Receipt,
  Settings,
  User2,
  UserCheck,
  UserCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface SidebarNavigationLink {
  icon: LucideIcon;
  link: string;
  text: string;
}

interface SidebarNavigation {
  name: string;
  links: SidebarNavigationLink[];
}

const adminNavigations: SidebarNavigation[] = [
  {
    name: "Overview",
    links: [{ icon: LayoutDashboard, link: "", text: "Dashboard" }],
  },
  {
    name: "Academic Structure",
    links: [
      {
        icon: Calendar,
        link: "/adminDashboard/session",
        text: "Sessions & Terms",
      },
      {
        icon: GraduationCap,
        link: "/adminDashboard/classes",
        text: "Classes & Arms",
      },
      { icon: BookOpen, link: "/adminDashboard/subject", text: "Subjects" },
      {
        icon: UserCheck,
        link: "/adminDashboard/teacher",
        text: "Teacher Assignments",
      },
    ],
  },
  {
    name: "People",
    links: [
      { icon: User2, link: "/adminDashboard/people", text: "Students" },
      { icon: User2, link: "/adminDashboard/guardians", text: "Guardians" },
      { icon: Church, link: "/adminDashboard/staff", text: "Staff Directory" },
    ],
  },
  {
    name: "Academics Attendance",
    links: [
      {
        icon: ClipboardCheck,
        link: "/adminDashboard/attendance",
        text: "Attendance Summary",
      },
      {
        icon: Award,
        link: "/adminDashboard/scores",
        text: "Scores & Grading",
      },
    ],
  },
  {
    name: "Finance & Bursary",
    links: [
      {
        icon: Receipt,
        link: "/finance/fees",
        text: "Fee Structure & Invoices",
      },
      {
        icon: CreditCard,
        link: "/finance/payments",
        text: "Payments & Receipts",
      },
    ],
  },
  {
    name: "Administration",
    links: [
      {
        icon: Bell,
        link: "/administration/announcements",
        text: "Announcements",
      },
      {
        icon: Settings,
        link: "/administration/settings",
        text: "School Settings",
      },
    ],
  },
];

export default function Sidebar() {
  const { user } = useAuthContext();
  return (
    <div className="bg-[#fdfcf9] h-full min-h-0 w-77.5 flex-col border-r hidden md:flex">
      <div className="flex shrink-0 gap-3 items-center mr-5 p-4">
        <Image src={"/logo.png"} alt={"SchoolOS LOGO"} width={40} height={40} />
        <div className="">
          <h1 className="font-bold">SchoolOs</h1>
          <p className="text-xs">Campus Operational Portal</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        <div className="space-y-2">
          {adminNavigations.map((navigation) => (
            <div key={navigation.name} className="space-y-2">
              <p className="text-xs uppercase font-semibold text-black/70">
                {navigation.name}
              </p>
              <div className="flex flex-col gap-y-1">
                {navigation.links.map((link, idx) => (
                  <Link key={idx} href={link.link}>
                    <Button
                      className={"w-full justify-start"}
                      variant={"ghost"}
                    >
                      <link.icon />
                      {link.text}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between p-4 border-t">
        <div className="flex gap-3 items-center">
          {" "}
          <div className="rounded-full p-3 bg-secondary">
            <p className="font-bold text-xs">
              {user?.firstName[0]}
              {user?.lastName[0]}
            </p>
          </div>
          <div className="text-xs">
            <p className="font-bold ">
              {user?.firstName} {user?.lastName}
            </p>
            <span className="text-[10px] text-zinc-500 capitalize">
              {" "}
              {user?.role.replace("_", " ")}
            </span>
          </div>
        </div>

        <Button variant={"destructive"}>
          <LogOut />
        </Button>
      </div>
    </div>
  );
}
