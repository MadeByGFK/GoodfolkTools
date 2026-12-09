import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Camp Utilities",
  description:
    "Free camping tools for packing, water planning, gear weight, and trip prep.",
  alternates: { canonical: "/camp" },
};

export default function CampUtilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
