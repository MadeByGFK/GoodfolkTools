import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "Flashcard Formatter",
  "Turn notes into simple question-and-answer flashcards for studying.",
  "/flashcard-formatter"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
