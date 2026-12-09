import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word Counter — Count Words & Characters",
  description:
    "Free word count tool: paste text to count words, characters with and without spaces, sentences, paragraphs, and estimated reading time instantly.",
  alternates: { canonical: "/word-character-counter" },
};

export default function WordCharacterCounterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}