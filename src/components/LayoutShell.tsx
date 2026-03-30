"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {!isHome && <Navbar />}
      <main className="flex-1">{children}</main>
      {!isHome && (
        <footer className="text-center py-4 text-sm text-foreground/50">
          What Bird Are You? &copy; 2026
        </footer>
      )}
    </>
  );
}
