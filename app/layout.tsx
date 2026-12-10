import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { MotionProvider } from "@/components/theme/motion-provider";
import { cn } from "@/lib/utils";
import { Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import UniverseBackdrop from "@/components/universe/UniverseBackdrop";
import { ResumeModalProvider } from "@/components/resume/ResumeModal";

const Glancyr = localFont({
  src: "./fonts/glancyr.ttf",
  variable: "--font-glancyr",
  weight: "100 900",
});

const Glancyr700 = localFont({
  src: "./fonts/glancyr700.ttf",
  variable: "--font-glancyr700",
  weight: "100 900",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-spaceGrotesk",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: {
    default:
      "RAMKISHOR M B | AI · Robotics · Computer Vision · Full-Stack Engineering",
    template: "%s | RAMKISHOR M B",
  },
  description:
    "Engineering portfolio of RAMKISHOR M B — B.Tech CSE (Medical Engineering) at SRM Institute of Science & Technology (Class of 2028), exploring AI, Robotics, Computer Vision, Full-Stack Engineering, and Embedded Systems.",
  authors: [{ name: "RAMKISHOR M B", url: "https://github.com/RAMKISHORMB" }],
  keywords: [
    "RAMKISHOR M B",
    "Robotics Engineering",
    "Autonomous Mobile Robots",
    "ROS 2",
    "Computer Vision",
    "Artificial Intelligence",
    "Full-Stack Engineering",
    "Embedded Systems",
    "CLAVE",
    "ForgeSight",
    "RHYTHM TRACE",
    "BioChemX",
    "FraudGuard",
    "SRM Institute of Science and Technology",
  ],
  creator: "RAMKISHOR M B",
  publisher: "RAMKISHOR M B",
  category: "Engineering Portfolio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "RAMKISHOR M B | Building Intelligence. Engineering the Future.",
    description:
      "CSE (Medical Engineering) Student · Robotics, Autonomous Systems, AI & Full-Stack Software Engineering · SRMIST Class of 2028.",
    siteName: "RAMKISHOR M B",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAMKISHOR M B | Robotics, AI & Full-Stack Portfolio",
    description:
      "Interactive AI & Engineering Portfolio · CLAVE, ForgeSight, RHYTHM-TRACE, BIOCHEM-AI-PRO, FraudGuard.",
    images: ["/opengraph-image"],
  },
  icons: [
    { rel: "icon", url: "/favicon/favicon.ico" },
    {
      rel: "icon",
      url: "/favicon/favicon-16x16.png",
      sizes: "16x16",
      type: "image/png",
    },
    {
      rel: "icon",
      url: "/favicon/favicon-32x32.png",
      sizes: "32x32",
      type: "image/png",
    },
    { rel: "apple-touch-icon", url: "/favicon/apple-touch-icon.png" },
  ],
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
        <body
        className={cn(
          Glancyr.variable,
          Glancyr700.variable,
          spaceGrotesk.variable,
          "bg-slate-50 text-slate-900 dark:bg-navy-950 dark:text-slate-100 relative overflow-x-hidden"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="ramkishor-theme-v3"
        >
          <MotionProvider>
            <ResumeModalProvider>
              <UniverseBackdrop />
              {children}
              <Analytics />
            </ResumeModalProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
