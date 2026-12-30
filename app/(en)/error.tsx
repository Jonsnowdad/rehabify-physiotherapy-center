"use client";

import { RouteErrorView } from "@/components/layout/RouteErrorView";

export default function EnglishError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteErrorView locale="en" error={error} reset={reset} />;
}
