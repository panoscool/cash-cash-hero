"use client";

import ErrorBoundary, { TError } from "@/components/error";
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";

export default function ErrorPage({ error, reset }: TError) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div>
      <ErrorBoundary error={error} reset={reset} />
      <NextError statusCode={500} title="An unexpected error occurred" />
    </div>
  );
}
