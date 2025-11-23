"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import { useEffect } from "react";
import ErrorBoundary, { type TError } from "@/components/error";

export default function GlobalError({ error, reset }: TError) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <ErrorBoundary error={error} reset={reset} />
        <NextError statusCode={500} title="An unexpected error occurred" />
      </body>
    </html>
  );
}
