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
    <div className="left-0 top-0 z-10 mr-0 flex w-[300px] flex-col pt-12 transition-all max-lg:fixed max-lg:h-screen max-lg:-translate-x-full max-lg:bg-white max-lg:p-4">
      <div className="flex-1">
        {sidebarItems.map((item, index) => (
          <Link
            href={item.href}
            key={index}
            className={cn(
              "flex items-center gap-4 rounded-full px-8 py-6 text-[#5F5F5F] transition-all",
              pathname === item.href
                ? "bg-gradient-to-r from-black to-[#070A54] text-white"
                : "hover:bg-muted hover:text-black",
            )}
          >
            <item.icon />
            <span>
              {item.title}
              {item.badge && (
                <span className="ml-3 rounded-full bg-red-500 px-2 py-1.5 text-2xs text-white">
                  {item.badge}
                </span>
              )}
            </span>
          </Link>
        ))}
      </div>
      <div className="rounded-2xl bg-white px-5 py-8 text-center">
        <h1 className="text-2xl font-bold">Buy more credits</h1>
        <p className="max mt-2 text-muted-foreground">
          Running out of credits? Buy more now to keep generating.
        </p>
        <Link href={"/app/buy"}>
          <Button className="mt-3" size={"lg"}>
            Buy Now
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
