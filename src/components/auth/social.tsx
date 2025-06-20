"use client";

import { Button, Divider, Stack } from "@mui/material";
import { GoogleIcon } from "../icons/google";
import { oAuthSignIn } from "@/server/actions/auth";
import { useTransition } from "react";

export function Social() {
  const [isPending, startTransition] = useTransition();

  const handleSignIn = (provider: "google") => {
    startTransition(() => {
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
