"use client";
import { Button } from "@/components/ui/button";
import { Calendar, Ellipsis, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useDialogContext } from "@/contexts/DialogProvider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Session() {
  const [activeTab, setActiveTab] = useState("academic-sessions");

  const { setOpenCreateAcademicSessionModal, setOpenCreateAcademicTermModal } =
    useDialogContext();

  const sessionsData = [
    {
      year: "2023/2024 Academic Year",
      startDate: "11 Sept 2023",
      endDate: "19 Jul 2024",
      status: "Archived / Inactive",
      Actions: <Ellipsis className="w-4 h-4" />,
    },
    {
      year: "2024/2025 Academic Year",
      startDate: "9 Sept 2024",
      endDate: "18 Jul 2025",
      status: "Current Active Session",
      Actions: <Ellipsis className="w-4 h-4" />,
    },
  ];

  const termsData = [
    {
      year: "First Term (2024/2025)",
      startDate: "9 Sept 2024",
      endDate: "15 Dec 2024",
      status: "Completed",
      Actions: <Ellipsis className="w-4 h-4" />,
    },
    {
      year: "Second Term (2024/2025)",
      startDate: "6 Jan 2025",
      endDate: "10 Apr 2025",
      status: "Current Active Term",
      Actions: <Ellipsis className="w-4 h-4" />,
    },
    {
      year: "Third Term (2024/2025)",
      startDate: "28 Apr 2025",
      endDate: "18 Jul 2025",
      status: "Upcoming",
      Actions: <Ellipsis className="w-4 h-4" />,
    },
  ];

  const currentData =
    activeTab === "academic-sessions" ? sessionsData : termsData;

  return (
    <div className="p-10">
      <div className="md:flex gap-4 rounded-md justify-between relative isolate mb-3">
        <div>
          <h1 className="text-black text-2xl font-semibold">
            Sessions & Academic Terms
          </h1>
          <p className="text-xs text-gray-500">
            Configure academic years, resumption schedules and define the active
            institutional term
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setOpenCreateAcademicSessionModal(true)}>
            <Plus /> New session
          </Button>
          <Button
            variant="outline"
            onClick={() => setOpenCreateAcademicTermModal(true)}
          >
            <Plus /> New Term
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v)}>
        <TabsList>
          <TabsTrigger value={"academic-sessions"}>
            Academic Sessions (2)
          </TabsTrigger>
          <TabsTrigger value={"school-terms"}>School Terms (3)</TabsTrigger>
        </TabsList>

        <Input
          type="search"
          placeholder={`Search ${activeTab} (e.g. 2024/2025)...`}
          className="my-5 w-[400px]"
        />

        <div className="w-full mx-auto">
          <div className="w-full bg-white rounded-lg border border-zinc-200 shadow-2xs overflow-hidden">
            <div className="grid grid-cols-12 hover:bg-zinc-100/50 bg-emerald-50/20 px-6 py-3 border-b border-zinc-200 text-xs font-semibold text-emerald-800/80 tracking-wider">
              <div className="col-span-4 text-zinc-400">
                {activeTab === "academic-sessions"
                  ? "Session Name"
                  : "Term Name"}
              </div>
              <div className="col-span-3 text-zinc-400">Start Date</div>
              <div className="col-span-3 text-zinc-400">End Date</div>
              <div className="col-span-2 text-zinc-400 text-right">Actions</div>
            </div>

            <div className="divide-y divide-zinc-200">
              {currentData.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 items-center px-6 py-5 hover:bg-zinc-50/80 transition-colors"
                >
                  <div className="col-span-4 flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-zinc-600" />
                    <span className="text-xs font-medium text-zinc-800">
                      {item.year}
                    </span>
                  </div>
                  <div className="col-span-3">
                    <span className="text-xs text-zinc-600">
                      {item.startDate}
                    </span>
                  </div>
                  <div className="col-span-3">
                    <span className="text-xs text-zinc-600">
                      {item.endDate}
                    </span>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button className="w-8 h-8 rounded-md hover:bg-zinc-100 flex items-center justify-center text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer">
                      {item.Actions}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
