import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

interface Props {
  searchParams: {
    tab: string;
  };
}

const page = ({ searchParams }: Props) => {
  return (
    <>
      <h1 className="text-5xl font-semibold">Settings</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        Add your API key details
      </p>
      <div className="flex mt-8 items-center bg-muted w-max rounded-full overflow-hidden">
        <Link
          href="/app/settings?tab=user"
          className={cn(
            "py-3 px-6",
            searchParams.tab === "user"
              ? "text-white bg-gradient-to-r from-black to-[#070A54]"
              : ""
          )}
        >
          User
        </Link>
        <Link
          href="/app/settings?tab=api"
          className={cn(
            "py-3 px-6",
            searchParams.tab === "api"
              ? "text-white bg-gradient-to-r from-black to-[#070A54]"
              : ""
          )}
        >
          OpenAi Api
        </Link>
      </div>
      <div className="grid mt-8 grid-cols-[repeat(autofit,minmax(300px,1fr))]">
        <div className="border p-5 rounded-2xl">
          
        </div>
      </div>
    </>
  );
};

export default page;
