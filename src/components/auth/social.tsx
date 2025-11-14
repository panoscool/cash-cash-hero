"use client";

import { Button, Divider, Stack } from "@mui/material";
import { sendGAEvent } from "@next/third-parties/google";
import { useTransition } from "react";
import { oAuthSignIn } from "@/server/actions/auth";
import { GoogleIcon } from "../icons/google";

export function Social() {
  const [isPending, startTransition] = useTransition();

  const handleSignIn = (provider: "google") => {
    startTransition(() => {
      sendGAEvent("event", "signin", { method: "google" });
      oAuthSignIn(provider);
    });
  };

  return (
    <Stack spacing={3}>
      <Button
        fullWidth
        variant="outlined"
        loading={isPending}
        loadingPosition="start"
        onClick={() => handleSignIn("google")}
        startIcon={<GoogleIcon />}
      >
        Sign in with Google
      </Button>
      <Divider>or</Divider>
    </Stack>
  );
}
