import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Make a Travel Checklist (Copyable Packing Checklist)",
  description:
    "How to make a travel checklist that actually gets used: copy the free packing checklist, then adjust it for trip length, weather, laundry access, and travel style.",
  alternates: { canonical: "/blog/how-to-build-a-simple-packing-list-before-travel" },
};

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
