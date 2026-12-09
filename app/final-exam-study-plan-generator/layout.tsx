import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "Final Exam Study Plan Generator",
  "Create a simple final exam study plan based on exam date, topics, available days, and study time.",
  "/final-exam-study-plan-generator"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
