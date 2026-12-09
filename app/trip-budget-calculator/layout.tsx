import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "Trip Budget Calculator",
  "Estimate total trip cost from transportation, lodging, food, activities, shopping, and buffer.",
  "/trip-budget-calculator"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
