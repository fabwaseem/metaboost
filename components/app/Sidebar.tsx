"use client";
import { sidebarItems } from "@/config/app";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/useRedux";
import { LogOut, Menu, Plus } from "lucide-react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const Sidebar = () => {
  const pathname = usePathname();
  const user = useAppSelector((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <div
        className={cn(
          "fixed left-0 top-0 z-10 h-full w-full bg-black/80 backdrop-blur-sm",
          isOpen ? "block" : "hidden",
        )}
        onClick={() => setIsOpen(false)}
      />
      <div
        className={cn(
          "left-0 top-0 z-20 mr-0 flex w-[350px] flex-col border-r border-[#222222] bg-[#0A0A0A] p-5 max-lg:fixed max-lg:h-screen max-lg:transition-all max-lg:duration-300",
          isOpen ? "translate-x-0" : "max-lg:-translate-x-full",
        )}
      >
        <Button
          size={"icon"}
          variant={"ghost"}
          className={cn(
            "absolute top-0 bg-[#111111] text-white transition-all duration-300 hover:bg-[#222222] lg:hidden",
            isOpen ? "left-[85%]" : "left-full",
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu />
        </Button>

        <div className="flex items-center gap-4 rounded-xl bg-[#111111] p-4">
          <Image
            src={user.data?.image || "/images/avatar.jpg"}
            width={50}
            height={50}
            alt="Logo"
            className="rounded-full ring-2 ring-primary/20"
          />
          <div>
            <h1 className="text-lg font-bold text-white">{user.data?.name}</h1>
            <p className="text-sm text-gray-400">
              <span className="font-normal">Balance:</span>{" "}
              <span className="font-bold text-primary">
                {user.data?.credits.balance}
              </span>{" "}
              credits
            </p>
          </div>
        </div>

        <div className="mt-8 flex-1 space-y-2">
          {sidebarItems.map((item, index) => (
            <Link
              href={item.href}
              key={index}
              className={cn(
                "group flex items-center gap-4 rounded-lg px-4 py-3 text-gray-400 transition-all hover:bg-[#111111]",
                pathname === item.href
                  ? "bg-gradient-to-r from-primary/20 to-secondary/20 text-white"
                  : "hover:text-white",
              )}
            >
              <item.icon className="transition-transform group-hover:scale-110" />
              <span>
                {item.title}
                {item.badge && (
                  <span className="ml-3 rounded-full bg-red-500/20 px-2 py-1 text-2xs text-red-500">
                    {item.badge}
                  </span>
                )}
              </span>
            </Link>
          ))}
          <button
            className={cn(
              "group flex w-full items-center gap-4 rounded-lg px-4 py-3 text-gray-400 transition-all hover:bg-[#111111] hover:text-white",
            )}
            onClick={() => {
              signOut({ callbackUrl: "/", redirect: true });
            }}
          >
            <LogOut className="transition-transform group-hover:scale-110" />
            <span>Logout</span>
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 p-6 text-center">
          <h1 className="text-xl font-bold text-white">Need More Credits?</h1>
          <p className="mt-2 text-sm text-gray-400">
            Running out of credits? Buy more now to keep generating.
          </p>
          <Link href={"/dashboard/credits"}>
            <Button
              className="mt-4 w-full bg-white/10 backdrop-blur-sm hover:bg-white/20"
              size={"lg"}
            >
              <Plus className="mr-2 h-5 w-5" />
              Buy Credits
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
