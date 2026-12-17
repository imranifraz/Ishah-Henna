"use client";

import { useEffect, useState } from "react";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Navigation from "@/components/ui/Navigation";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (loaded) {
      document.body.style.overflow = "";
      const timer = setTimeout(() => setShowContent(true), 50);
      return () => clearTimeout(timer);
    }
    document.body.style.overflow = "hidden";
  }, [loaded]);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          <div
            className="transition-opacity duration-1000"
            style={{ opacity: showContent ? 1 : 0 }}
          >
            {children}
          </div>
        </SmoothScroll>
      )}
    </>
  );
}
