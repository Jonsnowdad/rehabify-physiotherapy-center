import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleShell } from "@/components/layout/LocaleShell";
import { buildLocaleMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = buildLocaleMetadata("hi");

export default function HindiLayout({ children }: { children: ReactNode }) {
  return <LocaleShell locale="hi">{children}</LocaleShell>;
}
