import { type Breakpoint, useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

type BreakpointDirection = { type: "up" | "down" | "only"; value: Breakpoint };

export function useBreakpoint({ type, value }: BreakpointDirection) {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints[type](value), { noSsr: true });
}

export function useIsMobile() {
  return useBreakpoint({ type: "down", value: "sm" });
}

export function useIsDesktop() {
  return useBreakpoint({ type: "up", value: "md" });
}
