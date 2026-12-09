import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "Tile Calculator",
  "Estimate tile count, waste allowance, boxes needed, and material cost for a floor or wall.",
  "/tile-calculator"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
