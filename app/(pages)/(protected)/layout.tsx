import Loader from "@/components/common/Loader";
import Providers from "@/components/common/Providers";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Providers>
      <Loader>{children}</Loader>
    </Providers>
  );
};

export default layout;
