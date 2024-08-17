"use client";
import { sidebarItems } from "@/config/app";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "../ui/button";
import { useAppSelector } from "@/store/useRedux";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

const Sidebar = () => {
  const pathname = usePathname();

  const user = useAppSelector((state) => state.user);

  return (
    <div className="left-0 top-0 z-10 mr-0 flex w-[300px] flex-col transition-all max-lg:fixed max-lg:h-screen max-lg:-translate-x-full max-lg:bg-white max-lg:p-4">
      <div className="flex items-center gap-3">
        <Image
          src={user.data?.image || "/images/avatar.jpg"}
          width={50}
          height={50}
          alt="Logo"
          className="rounded-full"
        />
        <div>
          <h1 className="text-xl font-bold">{user.data?.name}</h1>
          <p className="text-sm text-muted-foreground">
            {user.data?.credits.balance} Credits Remaining
          </p>
        </div>
      </div>
      <div className="mt-10 flex-1">
        {sidebarItems.map((item, index) => (
          <Link
            href={item.href}
            key={index}
            className={cn(
              "flex items-center gap-4 rounded-full px-8 py-6 text-[#5F5F5F] transition-all",
              pathname === item.href
                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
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
        <button
          className={cn(
            "flex items-center gap-4 rounded-full px-8 py-6 text-[#5F5F5F] transition-all hover:bg-muted hover:text-black w-full",
          )}
          onClick={() => {
            signOut({ callbackUrl: "/", redirect: true });
          }}
        >
          <LogOut />
          <span>Logout</span>
        </button>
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
