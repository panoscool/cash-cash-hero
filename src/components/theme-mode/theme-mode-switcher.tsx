"use client";

import { useColorScheme } from "@mui/material/styles";
import ModeIcons from "./mode-icons";
import ModeNativeSelect from "./mode-native-select";

type Props = {
  type: "native" | "icons";
};

function ThemeModeSwitcher({ type }: Props) {
  const { mode, setMode } = useColorScheme();

  if (!mode) {
    return null;
  }

  switch (type) {
    case "native":
      return <ModeNativeSelect mode={mode} setMode={setMode} />;
    case "icons":
      return <ModeIcons mode={mode} setMode={setMode} />;
    default:
      return null;
  }
}

export default ThemeModeSwitcher;
