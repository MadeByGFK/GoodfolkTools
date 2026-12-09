import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "UUID Generator",
  "Generate one or more random UUIDs and copy them for testing, mock data, or development work.",
  "/uuid-generator"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
