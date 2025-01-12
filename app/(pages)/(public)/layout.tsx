import { auth } from "@/auth";
import GoogleAnalytics from "@/components/common/GoogleAnalytics";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import MouseFollower from "@/components/ui/MouseFollower";
import React from "react";

const layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth();
  return (
    <div>
      <Navbar session={session} />
      {children}
      <Footer />
      <MouseFollower />
      <GoogleAnalytics />
    </div>
  );
};

export default layout;
