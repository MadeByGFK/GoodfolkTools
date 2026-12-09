import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "GPA Calculator",
  "Free GPA calculator for college: enter course grades and credit hours to calculate your GPA on a standard 4.0 scale, with quality points shown.",
  "/gpa-calculator"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
