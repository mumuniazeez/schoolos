"use client";
// export const instant = false
import { Button } from "@/components/ui/button";
import { Calendar, Ellipsis, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { useDialogContext } from "@/contexts/DialogProvider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import * as api from "@/lib/api";
import { useAcademicSessionStore } from "@/stores/academicSessions.store";
import { useAcademicTermStore } from "@/stores/academicTerms.store";

export default function Session() {
  const [activeTab, setActiveTab] = useState("academic-sessions");
  const { academicSessions, setAcademicSessions } = useAcademicSessionStore();
  const { academicTerms, setAcademicTerms } = useAcademicTermStore();

  const [isLoading, setIsLoading] = useState(true);

  const { setOpenCreateAcademicSessionModal, setOpenCreateAcademicTermModal } =
    useDialogContext();

  useEffect(() => {
    async function load() {
      const access_token = localStorage.getItem("access_token");
      const [academicSessionRes, academicTermRes] = await Promise.all([
        api.academicSession.academicSessionControllerFindAllV1({
          auth: access_token!,
        }),
        api.academicTerm.academicTermControllerFindAllV1({
          auth: access_token!,
        }),
      ]);

      if (academicSessionRes.error || academicTermRes.error) {
        //handle error
        console.log(academicSessionRes.error, academicTermRes.error);
        setAcademicSessions([]);
      } else {
        console.log(academicSessionRes.data, academicTermRes.data)
        setAcademicSessions(academicSessionRes.data);
        setAcademicTerms(academicTermRes.data);
      }
      setIsLoading(false);
    }
    load();
  }, [setAcademicSessions, setAcademicTerms]);

  const isSessionsTab = activeTab === "academic-sessions";
  const currentData = isSessionsTab ? academicSessions : academicTerms;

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
            Academic Sessions ({academicSessions.length})
          </TabsTrigger>
          <TabsTrigger value={"school-terms"}>
            School Terms ({academicTerms.length})
          </TabsTrigger>
        </TabsList>

        <Input
          type="search"
          placeholder={`Search ${activeTab} (e.g. 2024/2025)...`}
          className="my-5 w-100"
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
              {isLoading ? (
                Array.from({ length: 4 }, (_, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-12 items-center px-6 py-5"
                    >
                      <div className="col-span-4 flex items-center gap-2.5">
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-40" />
                      </div>
                      <div className="col-span-3">
                        <Skeleton className="h-4 w-24" />
                      </div>
                      <div className="col-span-3">
                        <Skeleton className="h-4 w-24" />
                      </div>
                      <div className="col-span-2 flex justify-end">
                        <Skeleton className="h-8 w-8" />
                      </div>
                    </div>
                  ))
              ) : currentData.length === 0 ? (
                <p className="px-6 py-8 text-center text-sm text-zinc-500">
                  No {isSessionsTab ? "academic sessions" : "academic terms"}{" "}
                  yet.
                </p>
              ) : (
                currentData.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 items-center px-6 py-5 hover:bg-zinc-50/80 transition-colors"
                    >
                      <div className="col-span-4 flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-zinc-600" />
                        <span className="text-xs font-medium text-zinc-800">
                          {item.name}
                        </span>
                      </div>
                      <div className="col-span-3">
                        <span className="text-xs text-zinc-600">
                          {new Date(item.startData).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="col-span-3">
                        <span className="text-xs text-zinc-600">
                          {new Date(item.endData).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="col-span-2 flex justify-end">
                        <button className="w-8 h-8 rounded-md hover:bg-zinc-100 flex items-center justify-center text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer">
                          <Ellipsis className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
