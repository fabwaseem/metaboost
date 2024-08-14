"use client";
import { sidebarItems } from "@/config/app";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "../ui/button";

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <div className="w-[300px] z-10   transition-all flex flex-col pt-12 mr-0 max-lg:fixed  max-lg:h-screen top-0 left-0  max-lg:p-4 max-lg:bg-white max-lg:-translate-x-full">
      <div className="flex-1">
        {sidebarItems.map((item, index) => (
          <Link
            href={item.href}
            key={index}
            className={cn(
              "flex items-center gap-4 px-8 py-6   rounded-full text-[#5F5F5F]  transition-all",
              pathname === item.href
                ? "text-white bg-gradient-to-r from-black to-[#070A54]"
                : "hover:text-black hover:bg-muted"
            )}
          >
            <item.icon />
            <span>
              {item.title}
              {item.badge && (
                <span className="bg-red-500 text-white rounded-full px-2 py-1.5 ml-3 text-2xs">
                  {item.badge}
                </span>
              )}
            </span>
          </Link>
        ))}
      </div>
      {/* upgrade */}
      <div className="text-center bg-white rounded-2xl  p-10">
        <h1 className="text-2xl font-bold">Upgrade to PRO</h1>
        <p className="mt-3 text-muted-foreground max">
          Enjoy more features with pro plan
        </p>
        <Link href={"/app/upgrade"}>
          <Button className="mt-5" size={"lg"}>
            Upgrade
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
