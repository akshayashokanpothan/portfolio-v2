"use client";

import React from "react";
import { usePathname } from "next/navigation";

// The case-file home draws its own top bar and footer, so the shared ones are hidden on "/".
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/") return null;
  return <>{children}</>;
}
