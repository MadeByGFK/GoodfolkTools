import type { Metadata } from "next";
import { createToolMetadata } from "@/lib/seo";

export const metadata: Metadata = createToolMetadata(
  "Border Radius Previewer",
  "Preview CSS border radius values on cards and buttons, then copy ready-to-use CSS.",
  "/border-radius-previewer"
);

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
