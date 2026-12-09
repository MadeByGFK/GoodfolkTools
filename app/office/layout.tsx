import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Office Utilities",
  description:
    "Free tools for work, data cleanup, documents, and daily operations.",
  alternates: { canonical: "/office" },
};

export default function OfficeUtilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
