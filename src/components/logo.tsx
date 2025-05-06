import { Box } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

export function Logo({ href }: { href?: string }) {
  return (
    <Box sx={{ position: "relative", width: 54, height: 64 }} component={Link} href={href ?? "/"}>
      <Image alt="Logo" src="/logo.png" fill style={{ objectFit: "contain", paddingBlock: 8 }} />
    </Box>
  );
}
