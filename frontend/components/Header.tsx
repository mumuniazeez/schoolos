"use client"

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";



export default function Header() {
    const pathname = usePathname()

    const scrollToSection = (sectionId: string) => {
      const element = document.getElementById(sectionId)
        if (element){
          element.scrollIntoView({
            behavior: "smooth",
            block: "start"
          })
        }
    }
    return (
        <>
        <header className="w-full px-4 py-2 bg-white z-50 border border-zinc-200 sticky top-0">
            <div className="w-full flex items-center justify-between">
                   <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="SchoolOS Logo"
              width={40}
              height={40}
            />
            <div className="flex flex-col items-start ml-2">
              <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                SchoolOs
              </h2>
              <p className="text-[12px] text-zinc-500/70 dark:text-zinc-400">
                Multi-Campus Education Management
              </p>
            </div>
          </div>
          <nav className="flex items-center justify-center">
            <ul className="w-full flex items-center gap-4">
                <li 
                className={
                  pathname === "/Architecture"
                ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400 cursor-pointer"
                }
                onClick={() => scrollToSection("Architecture")}>Campus Governance</li>
                <li 
                className={
                  pathname === "/Stakeholder Workspaces"
                    ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400 cursor-pointer"
                 }
                 onClick={() => scrollToSection("Stakeholder Workspaces")}
                 > Stakeholder Workspaces</li>
                <li 
                className={
                  pathname === "/Core Modules"
                    ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400 cursor-pointer"
                }
                onClick={() => scrollToSection("Core Modules")}>Core Modules</li>
           
                <li 
                className={
                  pathname === "/Operations"
                    ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400  cursor-pointer"
              }
              onClick={() => scrollToSection("Operations")}>Operations</li>
                              <li 
                className={
                  pathname === "/Campus"
                    ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400 cursor-pointer"
              }
              onClick={() => scrollToSection("Campus")}>Licensing</li>
                <li 
                className={
                  pathname === "/FAQ"
                    ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400 cursor-pointer"
                }
                onClick={() => scrollToSection("FAQ")}>FAQ</li>
                 <li 
                className={
                  pathname === "/Signin"
                    ?  "text-[12px] font-semibold text-zinc-500 cursor-pointer hover:text-black hover:font-bold"
                : "text-[12px] font-bold text-slate-400 cursor-pointer"
                }
                onClick={() => scrollToSection("Signin")}>Sign in</li>
            </ul>
            </nav>
            <div className="items-center gap-3 flex">
                <Button className="bg-white cursor-pointer border border-zinc-200 hover:bg-zinc-100 text-black">
                    Register School
                </Button>
                <Link href="/dashboard">
                 <Button className="cursor-pointer">
                    <span>
                   Login
                    </span>
                    <ArrowRight/>
                </Button>
                </Link>
            </div>
             </div>        
        </header>
        </>
    )
}
