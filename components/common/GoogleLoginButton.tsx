import React from "react";
import { Button } from "../ui/button";
import { Google } from "./icons";
import { motion } from "framer-motion";
import { signIn } from "next-auth/react";

const GoogleLoginButton = () => {
  return (
    <form action={() => signIn("google")}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="overflow-hidden rounded-full"
      >
        <Button
          variant="outline"
          size="lg"
          className="group relative w-full overflow-hidden border border-white/10 bg-white/5 text-white backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_40px_8px_rgba(67,85,255,0.2)]"
          type="submit"
        >
          <div className="relative flex w-full items-center justify-center gap-3">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Google
                size={22}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </motion.div>
            <span className="text-sm font-medium text-white">
              Continue with Google
            </span>
          </div>

          {/* Animated gradient background */}
          <div className="group-hover:animate-gradient-slide absolute inset-0 -z-10 bg-[linear-gradient(45deg,transparent_25%,rgba(67,85,255,0.2)_50%,transparent_75%)] bg-[length:250%_250%] opacity-0 transition-all duration-500 group-hover:opacity-100" />

          {/* Shine effect */}
          <div className="absolute inset-0 -z-20 translate-x-[-100%] rotate-45 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-500 group-hover:translate-x-[200%] group-hover:opacity-100" />

          {/* Border gradient */}
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#4355ff]/40 to-[#ff3d79]/40 opacity-0 blur transition-all duration-500 group-hover:opacity-100" />
        </Button>
      </motion.div>
    </form>
  );
};

export default GoogleLoginButton;
