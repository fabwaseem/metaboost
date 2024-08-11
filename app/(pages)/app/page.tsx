import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

const page = () => {
  return (
    <>
      <h1 className="text-5xl font-semibold">Overview</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        Let&apos;s see stats of your CSV creation{" "}
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] mt-10 gap-5">
        <div
          className="p-5 bg-muted rounded-2xl relative text-white bg-cover bg-center "
          style={{ backgroundImage: "url('/images/card-bg.jpg')" }}
        >
          <div className="flex items-center justify-between">
            <p>Total Files</p>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <p className="flex items-center gap-2 bg-white/20 rounded-full text-xs  px-2 py-1">
                  AdobeStock <ChevronDown size={16} />
                </p>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>AdobeStock</DropdownMenuItem>
                <DropdownMenuItem>Shutterstock</DropdownMenuItem>
                <DropdownMenuItem>Unsplash</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <h1 className="mt-8 text-4xl font-black">26,236</h1>
          <div className="text-xs mt-3">
            <span className="bg-green-500 rounded-full  py-1 px-2 text-2xs">
              +3.2%
            </span>{" "}
            from last month
          </div>
        </div>
        <div
          className="p-5 bg-muted rounded-2xl relative text-white bg-cover bg-center"
          style={{ backgroundImage: "url('/images/card-bg.jpg')" }}
        >
          <div className="flex items-center justify-between">
            <p>Total Files</p>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <p className="flex items-center gap-2 bg-white/20 rounded-full text-xs  px-2 py-1">
                  AdobeStock <ChevronDown size={16} />
                </p>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>AdobeStock</DropdownMenuItem>
                <DropdownMenuItem>Shutterstock</DropdownMenuItem>
                <DropdownMenuItem>Unsplash</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <h1 className="mt-8 text-4xl font-black">26,236</h1>
          <div className="text-xs mt-3">
            <span className="bg-green-500 rounded-full  py-1 px-2 text-2xs">
              +3.2%
            </span>{" "}
            from last month
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
