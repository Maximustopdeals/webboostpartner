"use client";

import { useEffect, useState } from "react";
import FloatingActions from "@/components/FloatingActions";
import CookieBanner from "@/components/CookieBanner";

const MOUNT_DELAY_MS = 2500;

export default function ClientWidgets() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsMounted(true);
    }, MOUNT_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  if (!isMounted) return null;

  return (
    <>
      <FloatingActions />
      <CookieBanner />
    </>
  );
}
