"use client";

import { RouteErrorView } from "@/components/layout/RouteErrorView";

export default function HindiError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteErrorView locale="hi" error={error} reset={reset} />;
}
