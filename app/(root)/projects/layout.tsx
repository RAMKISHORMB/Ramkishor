import type { Metadata } from "next";
import React from "react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering projects by RAMKISHOR M B: ForgeSight, CLAVE, RHYTHM — TRACE, FraudGuard, BioChemX, and RoboTraverse.",
  ...(siteUrl ? { alternates: { canonical: "/projects" } } : {}),
  openGraph: {
    title: "Projects | RAMKISHOR M B",
    description:
      "AI, Robotics, Biomedical Signal Processing, and Embedded Systems projects by RAMKISHOR M B.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | RAMKISHOR M B",
    description:
      "AI, Robotics, Biomedical Signal Processing, and Embedded Systems projects by RAMKISHOR M B.",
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
