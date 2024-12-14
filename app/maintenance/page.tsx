import Link from "next/link";
import { Settings } from "lucide-react";

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-primary to-secondary px-4 text-center text-white">
      <Settings className="h-16 w-16 animate-spin" />
      <h1 className="mt-8 text-4xl font-bold sm:text-6xl">Under Maintenance</h1>
      <p className="mt-4 max-w-lg text-lg text-white/80">
        We&apos;re currently performing some maintenance on our site. We&apos;ll
        be back shortly. Thank you for your patience.
      </p>
    </div>
  );
}
