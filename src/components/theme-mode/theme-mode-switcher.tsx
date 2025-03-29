"use client";

import { useColorScheme } from "@mui/material/styles";
import ModeIcons from "./mode-icons";
import ModeNativeSelect from "./mode-native-select";

type Props = {
  iconSize?: "small" | "medium" | "large";
  type: "native" | "icons";
};

function ThemeModeSwitcher({ type, iconSize }: Props) {
  const { mode, setMode } = useColorScheme();

  if (!mode) {
    return null;
  }

  switch (type) {
    case "native":
      return <ModeNativeSelect mode={mode} setMode={setMode} />;
    case "icons":
      return <ModeIcons size={iconSize} mode={mode} setMode={setMode} />;
    default:
      return null;
  }
}

export default ThemeModeSwitcher;
