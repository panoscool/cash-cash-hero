import { Box } from "@mui/material";
import Image from "next/image";

export function Logo() {
  return (
    <Box sx={{ position: "relative", width: 54, height: 64 }}>
      <Image alt="Logo" src="/logo.png" fill style={{ objectFit: "contain", paddingBlock: 8 }} />
    </Box>
  );
}
