import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "API Response Formatter",
  "Format API response JSON, inspect status details, and copy clean output for debugging.",
  "/api-response-formatter"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
