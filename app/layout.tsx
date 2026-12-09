import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { MotionProvider } from "@/components/theme/motion-provider";
import { cn } from "@/lib/utils";
import { Space_Grotesk } from "next/font/google";
import GridPattern from "@/components/magicui/animated-grid-pattern";
import { Analytics } from "@vercel/analytics/next";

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
    default: "RAMKISHOR M B | Full-Stack Developer & Software Engineer",
    template: "%s | RAMKISHOR M B",
  },
  description:
    "Full-Stack Developer and Software Engineering undergraduate at SRM Institute of Science & Technology. Interested in backend development, React, Python, FastAPI, databases, cloud technologies, and intelligent software systems.",
  authors: [{ name: "RAMKISHOR M B", url: "https://github.com/RAMKISHORMB" }],
  keywords: [
    "RAMKISHOR M B",
    "Full-Stack Developer",
    "Software Engineer",
    "Backend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "SQLAlchemy",
    "CLAVE",
    "ForgeSight",
    "RHYTHM TRACE",
    "FraudGuard",
    "BioChemX",
    "SRM Tiruchirappalli",
  ],
  creator: "RAMKISHOR M B",
  publisher: "RAMKISHOR M B",
  category: "Software Engineering Portfolio",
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
    title: "RAMKISHOR M B | Full-Stack Developer & Software Engineer",
    description:
      "Full-Stack Developer and Software Engineering undergraduate building web applications, FastAPI backends, database systems, and intelligent software prototypes.",
    siteName: "RAMKISHOR M B",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAMKISHOR M B | Full-Stack Developer & Software Engineer",
    description:
      "Full-Stack Developer & Software Engineer · SRM Institute of Science & Technology (Class of 2028) · React, Next.js, TypeScript, Python, FastAPI, PostgreSQL.",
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
        >
          <MotionProvider>
            {children}
            <Analytics />
            <div className="pointer-events-none fixed inset-0 size-full overflow-hidden -z-10">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.06),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.05),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.12),transparent_55%)]" />
              <GridPattern
                numSquares={18}
                maxOpacity={0.11}
                duration={5}
                className={cn(
                  "[mask-image:radial-gradient(900px_circle_at_center,white,transparent)] w-full",
                  "inset-x-0 inset-y-0 h-full skew-y-6 fill-blue-500/10 stroke-slate-300/60 dark:fill-cyan-400/20 dark:stroke-blue-400/15"
                )}
              />
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
