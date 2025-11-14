"use client";

import { Box } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

export function Logo({ href }: { href?: string }) {
  return (
    <Box
      component={Link}
      href={href ?? "/"}
      sx={{
        position: "relative",
        display: "inline-block",
        width: 54,
        height: 64,
      }}
    >
      <Image
        alt="Logo"
        src="/logo.png"
        priority={true}
        fill
        style={{ objectFit: "contain", paddingBlock: 8 }}
      />
    </Box>
  );
}
