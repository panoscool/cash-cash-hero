"use client";

import { LinearProgress, Box } from "@mui/material";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

export default function NavigationLoading() {
  const [isNavigating, setIsNavigating] = useState(false);
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (pathname !== prevPathnameRef.current) {
      setIsNavigating(true);
      prevPathnameRef.current = pathname;

      // Use requestAnimationFrame to wait for the next paint
      // This ensures the new page has been rendered
      const frameId = requestAnimationFrame(() => {
        setIsNavigating(false);
      });

      // Cleanup runs when pathname changes (not when component unmounts)
      return () => cancelAnimationFrame(frameId);
    }
  }, [pathname]);

  if (!isNavigating) return null;

  return (
    <Box sx={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999 }}>
      <LinearProgress />
    </Box>
  );
}
