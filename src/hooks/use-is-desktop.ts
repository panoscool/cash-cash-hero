import { Theme, useMediaQuery } from "@mui/material";

function useIsDesktop() {
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up("md"), { noSsr: true });

  return isDesktop;
}

export default useIsDesktop;
