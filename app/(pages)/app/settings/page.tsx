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
      <p className="mt-2 text-sm text-muted-foreground">
        Add your API key details
      </p>
      <div className="mt-8 flex w-max items-center overflow-hidden rounded-full bg-muted">
        <Link
          href="/app/settings?tab=user"
          className={cn(
            "px-6 py-3",
            searchParams.tab === "user"
              ? "bg-secondary text-secondary-foreground"
              : "",
          )}
        >
          User
        </Link>
        <Link
          href="/app/settings?tab=api"
          className={cn(
            "px-6 py-3",
            searchParams.tab === "api"
              ? "bg-secondary text-secondary-foreground"
              : "",
          )}
        >
          OpenAi Api
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-[repeat(autofit,minmax(300px,1fr))]">
        <div className="rounded-2xl border p-5"></div>
      </div>
    </>
  );
};

export default page;
