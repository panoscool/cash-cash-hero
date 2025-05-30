"use client";

import ErrorBoundary, { TError } from "@/components/error";

export default function ErrorPage({ error, reset }: TError) {
  return <ErrorBoundary error={error} reset={reset} />;
}
