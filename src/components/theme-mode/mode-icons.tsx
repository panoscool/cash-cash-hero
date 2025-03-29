"use client";

import { ThemeMode } from "@/lib/types/common";
import ComputerIcon from "@mui/icons-material/Computer";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Card, IconButton, Theme } from "@mui/material";
import { styled } from "@mui/material/styles";

const IconGroup = styled(Card)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  padding: "0.15rem",
  borderRadius: "1rem",
  backgroundColor: theme.palette.background.paper,
}));

type Props = {
  size?: "small" | "medium" | "large";
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

function ModeIcons({ mode, setMode, size }: Props) {
  const isActive = (theme: Theme, m: ThemeMode) => {
    return mode === m ? theme.palette.action.selected : undefined;
  };

  return (
    <IconGroup variant="outlined">
      <IconButton
        onClick={() => setMode("light")}
        sx={{ bgcolor: (theme) => isActive(theme, "light") }}
      >
        <LightModeIcon fontSize={size} />
      </IconButton>
      <IconButton
        onClick={() => setMode("system")}
        sx={{ bgcolor: (theme) => isActive(theme, "system") }}
      >
        <ComputerIcon fontSize={size} />
      </IconButton>
      <IconButton
        onClick={() => setMode("dark")}
        sx={{ bgcolor: (theme) => isActive(theme, "dark") }}
      >
        <DarkModeIcon fontSize={size} />
      </IconButton>
    </IconGroup>
  );
}

export default ModeIcons;
