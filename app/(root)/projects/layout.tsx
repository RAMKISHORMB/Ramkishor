import type { Metadata } from "next";
import React from "react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software engineering case studies by RAMKISHOR M B: CLAVE, ForgeSight, RHYTHM — TRACE, FraudGuard, and BioChemX.",
  ...(siteUrl ? { alternates: { canonical: "/projects" } } : {}),
  openGraph: {
    title: "Projects | RAMKISHOR M B",
    description:
      "Full-stack, backend API, database, and intelligent software engineering case studies by RAMKISHOR M B.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | RAMKISHOR M B",
    description:
      "Full-stack, backend API, database, and intelligent software engineering case studies by RAMKISHOR M B.",
    images: ["/opengraph-image"],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
