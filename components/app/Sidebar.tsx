"use client";
import { sidebarItems } from "@/config/app";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/useRedux";
import { LogOut, Menu, Plus, Sparkles, Download } from "lucide-react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { useWindowWidth } from "@/hooks/useWindowWidth";

const Sidebar = () => {
  const pathname = usePathname();
  const user = useAppSelector((state) => state.user);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const width = useWindowWidth();

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        className={cn(
          "fixed left-0 top-0 z-10 h-full w-full bg-black/60 backdrop-blur-sm lg:hidden",
          isOpen ? "block" : "hidden",
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ x: width > 1024 ? 0 : isOpen ? 0 : -350 }}
        className={cn(
          "left-0 top-0 z-20 mr-0 flex h-screen w-[350px] flex-col border-r border-white/10 bg-[#030014] p-5",
          "fixed lg:static lg:translate-x-0",
        )}
      >
        {/* Toggle Button */}
        <Button
          size={"icon"}
          variant={"ghost"}
          className={cn(
            "absolute right-0 top-0 translate-x-full bg-[#030014] text-white transition-all duration-300 hover:bg-white/10 lg:hidden",
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu />
        </Button>

        {/* User Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
          <div className="relative flex items-center gap-4">
            <Image
              src={user.data?.image || "/images/avatar.jpg"}
              width={50}
              height={50}
              alt="Logo"
              className="rounded-full ring-2 ring-[#4355ff]/20"
            />
            <div>
              <h1 className="text-lg font-bold text-white">
                {user.data?.name}
              </h1>
              <p className="text-sm text-zinc-400">
                <span className="font-normal">Balance:</span>{" "}
                <span className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] bg-clip-text font-bold text-transparent">
                  {user.data?.credits.balance}
                </span>{" "}
                credits
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 flex-1 space-y-2"
        >
          {sidebarItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-4 overflow-hidden rounded-lg px-4 py-3 text-zinc-400 transition-all hover:border-white/20 hover:bg-white/5",
                  pathname === item.href
                    ? "border border-white/10 bg-white/5 text-white backdrop-blur-sm"
                    : "border border-transparent",
                )}
              >
                {pathname === item.href && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-gradient-to-r from-[#4355ff]/10 to-[#ff3d79]/10"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative flex items-center gap-4">
                  <item.icon className="transition-transform group-hover:scale-110" />
                  <span>
                    {item.title}
                    {item.badge && (
                      <span className="ml-3 rounded-full bg-[#ff3d79]/20 px-2 py-1 text-2xs text-[#ff3d79]">
                        {item.badge}
                      </span>
                    )}
                  </span>
                </span>
              </Link>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: sidebarItems.length * 0.1 }}
          >
            <button
              className={cn(
                "group relative flex w-full items-center gap-4 overflow-hidden rounded-lg border border-transparent px-4 py-3 text-zinc-400 transition-all hover:border-white/20 hover:bg-white/5",
              )}
              onClick={() => {
                signOut({ callbackUrl: "/", redirect: true });
              }}
            >
              <LogOut className="transition-transform group-hover:scale-110" />
              <span>Logout</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Video Downloader Promo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/20 via-transparent to-[#ff3d79]/20" />
          <div className="relative text-center">
            <Download className="mx-auto mb-4 h-8 w-8 text-[#4355ff] animate-bounce" />
            <h1 className="text-xl font-bold text-white">Download Any Video</h1>
            <div className="mt-3 space-y-2">
              <p className="text-sm text-zinc-400">
                ✨ YouTube, Instagram, TikTok & more
              </p>
              <p className="text-sm text-zinc-400">
                ⚡ Lightning-fast downloads
              </p>
              <p className="text-sm text-zinc-400">
                🎯 Choose any quality, up to 4K
              </p>
              <p className="text-sm text-zinc-400">
                🎁 100% Free, No signup needed
              </p>
            </div>
            <a
              href="https://vidyoza.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block"
            >
              <Button
                className="w-full border border-white/10 bg-gradient-to-r from-[#4355ff] to-[#ff3d79] text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
                size={"lg"}
              >
                <Download className="mr-2 h-5 w-5" />
                Download Videos Now
              </Button>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Sidebar;
