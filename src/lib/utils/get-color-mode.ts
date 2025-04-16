import { ThemeMode } from "../types/common";

type SystemMode = "light" | "dark";

export const getColorMode = (mode?: ThemeMode, systemMode?: SystemMode): SystemMode => {
  if (mode === "system") {
    return systemMode as SystemMode;
  }

  return mode ?? "light";
};
