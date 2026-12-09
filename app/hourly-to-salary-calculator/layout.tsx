import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "Hourly to Salary Calculator",
  "Convert hourly pay to weekly, monthly, and yearly income estimates.",
  "/hourly-to-salary-calculator"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
