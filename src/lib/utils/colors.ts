import { ThemeMode } from "../types/common";

type SystemMode = "light" | "dark";

export const getColorMode = (mode?: ThemeMode, systemMode?: SystemMode): SystemMode => {
  if (mode === "system") {
    return systemMode as SystemMode;
  }

  return mode ?? "light";
};

export function stringToColorHEX(string: string) {
  let hash = 0;

  for (let i = 0; i < string?.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (let i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }

  return color;
}

export function stringToColorRGBA(string: string, transparency = 1) {
  let hash = 0;
  for (let i = 0; i < string.length; i++) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "rgba(";
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `${value}, `;
  }

  color += `${transparency})`;

  return color;
}
