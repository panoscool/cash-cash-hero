"use client";

import { Button, Divider, Stack } from "@mui/material";
import { GoogleIcon } from "../icons/google";
import { oAuthSignIn } from "@/server/actions/auth";

export function Social() {
  return (
    <Stack spacing={3}>
      <Button
        fullWidth
        variant="outlined"
        onClick={() => oAuthSignIn("google")}
        startIcon={<GoogleIcon />}
      >
        Sign in with Google
      </Button>
      <Divider>or</Divider>
    </Stack>
  );
}
