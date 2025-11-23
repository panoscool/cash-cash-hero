"use client";

import {
  CloseRounded,
  NavigateBefore,
  NavigateNext,
} from "@mui/icons-material";
import { Box, Button, Paper, Popover, Stack, Typography } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAppContext } from "@/context/app-context";
import { useIsMobile } from "@/hooks/use-breakpoint";
import { localGet, localSet } from "@/lib/utils/browser/local-storage";

type AnchorPlacement = "top" | "bottom" | "left" | "right";

type AnchorStep = {
  kind: "anchor";
  selector: string;
  title: string;
  content: string;
  placement?: AnchorPlacement;
  navigate?: { path?: string; tab?: "groups" | "categories" };
};

type AnchorRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type CenterStep = {
  kind: "center";
  title: string;
  content: string;
  navigate?: { path?: string; tab?: "groups" | "categories" };
};

type Step = AnchorStep | CenterStep;

const ONBOARDING_TOUR_KEY = "onboarding-tour-completed";

/**
 * OnboardingTour
 * - Runs once per user (persisted in localStorage)
 * - Highlights: Groups menu, Categories tab, Create transaction button
 */
export default function OnboardingTour() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { drawerOpen, toggleDrawer } = useAppContext();
  const isMobile = useIsMobile();

  const alreadyCompleted = useMemo(
    () => Boolean(localGet<boolean>(ONBOARDING_TOUR_KEY, false)),
    [],
  );

  // Allow manual restart via ?tour=1
  const forceRun = searchParams?.get("tour") === "1";

  const [run, setRun] = useState<boolean>(forceRun || !alreadyCompleted);
  const [stepIndex, setStepIndex] = useState(0);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [anchorPos, setAnchorPos] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [anchorRect, setAnchorRect] = useState<AnchorRect | null>(null);
  const waitTimer = useRef<number | null>(null);

  // Step flow as requested (memoized to keep a stable reference for hooks)
  const steps: Step[] = useMemo(
    () => [
      // 0: Intro in the middle on /dashboard
      {
        kind: "center",
        title: "Welcome to your Dashboard",
        content:
          "Your main hub for groups, transactions, and insights. — See everything important at a glance.",
        navigate: { path: "/dashboard" },
      },
      // 1: Sidebar groups list
      {
        kind: "anchor",
        selector: "[data-tour='groups']",
        title: "Groups list",
        content:
          "All your groups in one place. Select one to see its transactions and charts. — Keeps your shared and personal finances organized.",
        placement: "right",
      },
      // 2: User menu (profile/settings/logout/theme/support app)
      {
        kind: "anchor",
        selector: "[data-tour='user-menu']",
        title: "Your profile & settings",
        content:
          "Change theme, adjust settings, log out, or support the app via 'Buy me a coffee'. — Personalize your experience and keep things running smoothly.",
        placement: "right",
      },
      // 3: Groups inside settings (center)
      {
        kind: "center",
        title: "Manage your groups",
        content:
          "Create personal or shared groups, set currencies, and invite members. — Control who you share with and how you track expenses.",
        navigate: { path: "/settings", tab: "groups" },
      },
      // 4: Add group button
      {
        kind: "anchor",
        selector: "[data-tour='add-group']",
        title: "Create a group",
        content:
          "Add a new group and invite members for shared expenses. — Perfect for trips, roommates, or joint projects.",
        placement: "bottom",
        navigate: { path: "/settings", tab: "groups" },
      },
      // 5: Group actions
      {
        kind: "anchor",
        selector: "[data-tour='group-actions']",
        title: "Group actions",
        content:
          "Edit details, update members, or remove a group. — Keeps your groups up to date and relevant.",
        placement: "left",
        navigate: { path: "/settings", tab: "groups" },
      },
      // 6: Categories (center)
      {
        kind: "center",
        title: "Categories",
        content:
          "Customize income and expense categories to fit your workflow. — Makes reports more meaningful and easier to read.",
        navigate: { path: "/settings", tab: "categories" },
      },
      // 7: Add category
      {
        kind: "anchor",
        selector: "[data-tour='add-category']",
        title: "Add a category",
        content:
          "Create a category with a name and icon. — Tailor your tracking to exactly what matters to you.",
        placement: "bottom",
        navigate: { path: "/settings", tab: "categories" },
      },
      // 8: Category actions
      {
        kind: "anchor",
        selector: "[data-tour='category-actions']",
        title: "Category actions",
        content:
          "Edit, change icons, or delete categories you no longer need. — Keeps your list clean and relevant.",
        placement: "left",
        navigate: { path: "/settings", tab: "categories" },
      },
      // 9: Add transaction (Top bar)
      {
        kind: "anchor",
        selector: "[data-tour='add-transaction']",
        title: "Add a transaction",
        content:
          "Quickly record an expense or income from anywhere. — Capture details before you forget them.",
        placement: "bottom",
      },
      // 10: Finish (center)
      {
        kind: "center",
        title: "You’re all set!",
        content:
          "You can restart this tour anytime from /dashboard?tour=1. — Enjoy exploring your new workspace.",
      },
    ],
    [],
  );

  // Ensure sidebar is visible for the groups and user-menu steps; auto-close on mobile afterwards
  useEffect(() => {
    if (!run) return;
    const shouldOpenDrawer = stepIndex === 1 || stepIndex === 2; // groups or user-menu
    if (shouldOpenDrawer) {
      if (!drawerOpen) toggleDrawer({} as unknown as React.MouseEvent, true);
    } else if (isMobile && drawerOpen) {
      toggleDrawer({} as unknown as React.MouseEvent, false);
    }
  }, [run, stepIndex, drawerOpen, toggleDrawer, isMobile]);

  // Handle per-step navigation
  useEffect(() => {
    if (!run) return;
    const current = steps[stepIndex];
    if (!current) return;

    // Dashboard for step 0
    if (stepIndex === 0 && pathname !== "/dashboard") {
      router.replace("/dashboard");
      return;
    }

    // Settings navigation when requested
    if (current.navigate) {
      const { path, tab } = current.navigate;
      if (path === "/settings") {
        const search = new URLSearchParams(searchParams?.toString() ?? "");
        if (tab && search.get("tab") !== tab) search.set("tab", tab);
        const target = `/settings?${search.toString()}`;
        if (
          !pathname?.startsWith("/settings") ||
          (tab && searchParams?.get("tab") !== tab)
        ) {
          router.replace(target);
          return;
        }
      } else if (path && pathname !== path) {
        router.replace(path);
        return;
      }
    }
  }, [run, stepIndex, pathname, searchParams, router, steps]);

  // Reset any previous anchor/position when step changes to avoid stale placement
  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    setAnchorEl(null);
    setAnchorPos(null);
    setAnchorRect(null);
  }, [stepIndex]);

  // Resolve anchor element or center position (retry loop)
  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (!run) return;
    const current = steps[stepIndex];
    if (!current) return;

    const tryFind = () => {
      if (current.kind === "center") {
        setAnchorEl(null);
        setAnchorPos({
          top: Math.round(window.innerHeight / 2),
          left: Math.round(window.innerWidth / 2),
        });
        setAnchorRect(null);
        if (waitTimer.current) window.clearTimeout(waitTimer.current);
        waitTimer.current = null;
        return;
      }

      const el = current.selector
        ? (document.querySelector(current.selector) as HTMLElement | null)
        : null;
      if (el) {
        // ensure it's visible, then record its rect for highlight
        try {
          el.scrollIntoView({ block: "center", inline: "center" });
        } catch {}
        setAnchorEl(el);
        setAnchorPos(null);
        const rect = el.getBoundingClientRect();
        setAnchorRect({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
        if (waitTimer.current) window.clearTimeout(waitTimer.current);
        waitTimer.current = null;
      } else {
        waitTimer.current = window.setTimeout(
          tryFind,
          250,
        ) as unknown as number;
      }
    };

    tryFind();

    return () => {
      if (waitTimer.current) window.clearTimeout(waitTimer.current);
      waitTimer.current = null;
    };
  }, [run, stepIndex, pathname, searchParams, steps]);

  // Keep spotlight aligned with the target on resize/scroll
  useEffect(() => {
    if (!run) return;
    const current = steps[stepIndex];
    if (!current || current.kind !== "anchor" || !anchorEl) return;

    const update = () => {
      const rect = anchorEl.getBoundingClientRect();
      setAnchorRect({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [run, stepIndex, anchorEl, steps]);

  const handleClose = () => {
    setRun(false);
    localSet(ONBOARDING_TOUR_KEY, true);
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    setStepIndex((i) => Math.max(0, i - 1));
  };

  if (!run) return null;

  const step = steps[stepIndex];

  const toOrigins = (placement?: AnchorPlacement) => {
    const anchorOrigin =
      placement === "top"
        ? { vertical: "top" as const, horizontal: "center" as const }
        : placement === "left"
          ? { vertical: "center" as const, horizontal: "left" as const }
          : placement === "right"
            ? { vertical: "center" as const, horizontal: "right" as const }
            : { vertical: "bottom" as const, horizontal: "center" as const };

    const transformOrigin =
      placement === "top"
        ? { vertical: "bottom" as const, horizontal: "center" as const }
        : placement === "left"
          ? { vertical: "center" as const, horizontal: "right" as const }
          : placement === "right"
            ? { vertical: "center" as const, horizontal: "left" as const }
            : { vertical: "top" as const, horizontal: "center" as const };

    return { anchorOrigin, transformOrigin };
  };

  // On mobile, avoid left/right placements; for user-menu specifically prefer top
  const placement = (() => {
    if (step.kind !== "anchor") return undefined;
    const isUserMenu =
      (step as AnchorStep).selector === "[data-tour='user-menu']";
    if (isMobile && isUserMenu) return "top" as AnchorPlacement;
    if (isMobile && (step.placement === "left" || step.placement === "right"))
      return "bottom" as AnchorPlacement;
    return step.placement;
  })();

  const origins = step.kind === "anchor" ? toOrigins(placement) : undefined;
  const centerOrigins = {
    anchorOrigin: {
      vertical: "center" as const,
      horizontal: "center" as const,
    },
    transformOrigin: {
      vertical: "center" as const,
      horizontal: "center" as const,
    },
  };

  return (
    <>
      {/* Dim overlay; when anchoring, carve a spotlight hole around the element */}
      {step.kind === "anchor" && anchorRect ? (
        (() => {
          const pad = 10;
          const vw = typeof window !== "undefined" ? window.innerWidth : 0;
          const vh = typeof window !== "undefined" ? window.innerHeight : 0;
          const holeTop = Math.max(0, Math.round(anchorRect.top) - pad);
          const holeLeft = Math.max(0, Math.round(anchorRect.left) - pad);
          const holeWidth = Math.min(
            vw,
            Math.round(anchorRect.width) + pad * 2,
          );
          const holeHeight = Math.min(
            vh,
            Math.round(anchorRect.height) + pad * 2,
          );
          return (
            <>
              {/* top strip */}
              <Box
                sx={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: holeTop,
                  bgcolor: "rgba(0,0,0,0.45)",
                  zIndex: 1200,
                  pointerEvents: "none",
                }}
              />
              {/* left strip */}
              <Box
                sx={{
                  position: "fixed",
                  top: holeTop,
                  left: 0,
                  width: holeLeft,
                  height: holeHeight,
                  bgcolor: "rgba(0,0,0,0.45)",
                  zIndex: 1200,
                  pointerEvents: "none",
                }}
              />
              {/* right strip */}
              <Box
                sx={{
                  position: "fixed",
                  top: holeTop,
                  left: holeLeft + holeWidth,
                  width: Math.max(0, vw - (holeLeft + holeWidth)),
                  height: holeHeight,
                  bgcolor: "rgba(0,0,0,0.45)",
                  zIndex: 1200,
                  pointerEvents: "none",
                }}
              />
              {/* bottom strip */}
              <Box
                sx={{
                  position: "fixed",
                  top: holeTop + holeHeight,
                  left: 0,
                  width: "100vw",
                  height: Math.max(0, vh - (holeTop + holeHeight)),
                  bgcolor: "rgba(0,0,0,0.45)",
                  zIndex: 1200,
                  pointerEvents: "none",
                }}
              />
            </>
          );
        })()
      ) : (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.4)",
            // Keep below MUI Modal (1300) used by Popover
            zIndex: 1200,
            pointerEvents: "none",
          }}
        />
      )}

      <Popover
        open={step.kind === "center" ? Boolean(anchorPos) : Boolean(anchorEl)}
        anchorEl={step.kind === "anchor" ? anchorEl : undefined}
        anchorReference={step.kind === "center" ? "anchorPosition" : "anchorEl"}
        anchorPosition={
          step.kind === "center" ? (anchorPos ?? undefined) : undefined
        }
        onClose={handleClose}
        anchorOrigin={
          step.kind === "anchor"
            ? origins?.anchorOrigin
            : centerOrigins.anchorOrigin
        }
        transformOrigin={
          step.kind === "anchor"
            ? origins?.transformOrigin
            : centerOrigins.transformOrigin
        }
      >
        <Paper
          elevation={4}
          sx={{
            p: 2,
            maxWidth: { xs: "min(92vw, 360px)", sm: 360 },
            position: "relative",
          }}
        >
          {/* Arrow for anchor steps */}
          {step.kind === "anchor" && (
            <Box
              sx={(theme) => ({
                position: "absolute",
                width: 0,
                height: 0,
                ...(placement === "top" && {
                  left: "50%",
                  bottom: -8,
                  transform: "translateX(-50%)",
                  borderLeft: "8px solid transparent",
                  borderRight: "8px solid transparent",
                  borderTop: `8px solid ${theme.palette.background.paper}`,
                }),
                ...((placement === "bottom" || !placement) && {
                  left: "50%",
                  top: -8,
                  transform: "translateX(-50%)",
                  borderLeft: "8px solid transparent",
                  borderRight: "8px solid transparent",
                  borderBottom: `8px solid ${theme.palette.background.paper}`,
                }),
                ...(placement === "left" && {
                  right: -8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  borderTop: "8px solid transparent",
                  borderBottom: "8px solid transparent",
                  borderLeft: `8px solid ${theme.palette.background.paper}`,
                }),
                ...(placement === "right" && {
                  left: -8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  borderTop: "8px solid transparent",
                  borderBottom: "8px solid transparent",
                  borderRight: `8px solid ${theme.palette.background.paper}`,
                }),
              })}
            />
          )}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            gap={1}
          >
            <Typography variant="subtitle1" fontWeight={700}>
              {step.title}
            </Typography>
            <Button
              size="small"
              onClick={handleClose}
              startIcon={<CloseRounded fontSize="small" />}
            >
              Skip
            </Button>
          </Stack>
          <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
            {step.content}
          </Typography>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="caption">
              Step {stepIndex + 1} of {steps.length}
            </Typography>
            <Box>
              <Button
                onClick={handlePrev}
                disabled={stepIndex === 0}
                startIcon={<NavigateBefore />}
              >
                Back
              </Button>
              <Button
                size="small"
                variant="contained"
                onClick={handleNext}
                endIcon={<NavigateNext />}
              >
                {stepIndex === steps.length - 1 ? "Done" : "Next"}
              </Button>
            </Box>
          </Stack>
        </Paper>
      </Popover>
    </>
  );
}
