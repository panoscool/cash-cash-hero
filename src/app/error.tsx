"use client";

import ErrorBoundary, { TError } from "@/components/error";

const ErrorPage = ({ error, reset }: TError) => {
  return <ErrorBoundary error={error} reset={reset} />;
};

export default ErrorPage;
