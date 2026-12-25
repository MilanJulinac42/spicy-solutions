"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { recordPage } from "@/lib/visit";

/**
 * Remembers the visitor's path through the site so an inquiry can say where it
 * came from. GA4 page views are separate: gtag sends the first one itself and
 * GA4's enhanced measurement sends one per client-side navigation.
 */
export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) recordPage(pathname);
  }, [pathname]);

  return null;
}
