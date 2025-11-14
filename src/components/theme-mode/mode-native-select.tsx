"use client";

import type { ThemeMode } from "@/lib/types/common";

type Props = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

function ModeNativeSelect({ mode, setMode }: Props) {
  return (
    <select
      value={mode}
      onChange={(event) => {
        setMode(event.target.value as ThemeMode);
      }}
    >
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}

export default ModeNativeSelect;
