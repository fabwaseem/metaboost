import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="primary-grad relative min-h-screen overflow-clip bg-gradient-to-b py-[72px] text-white sm:py-24">
      <div className="absolute left-1/2 top-[calc(100%-96px)] h-[375px] w-[750px] -translate-x-1/2 rounded-[100%] border border-[#B48CDE] bg-black bg-[radial-gradient(closest-side,#000_82%,#9560EB)] sm:top-[calc(100%-120px)] sm:h-[728px] sm:w-[1536px] lg:h-[700px] lg:w-[2380px]" />
      <div className="container relative">
        <div className="flex items-center justify-center">
          <p className="inline-flex gap-3 rounded-lg border border-zinc-800 px-2 py-1">
            <span className="text-white/50">MetaBoost Version 2.0 is here</span>
            {/* <span className="inline-flex items-center gap-1">
              <span>Read More</span>
              <ArrowRight />
            </span> */}
          </p>
        </div>
        <div className="mt-8 flex justify-center">
          <div className="relative inline-flex">
            <h1 className="inline-flex text-center text-7xl font-bold tracking-tighter sm:text-[150px]">
              Bulk Metadata <br />
              Like Pro`&apos;s
            </h1>
          </div>
        </div>
        <div className="flex justify-center">
          <p className="mt-8 max-w-xl text-center text-xl">
            Streamline your microstock workflow with our efficient tool. Select
            your files and instantly generate a CSV containing metadata for
            thousands of images, saving time and effort in the upload process.
          </p>
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href={"/login"}
            className="rounded-lg bg-white px-5 py-3 font-medium text-black"
          >
            Get started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
