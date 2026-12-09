import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Techstack from "@/components/TechStack";
import ExperienceEducation from "@/components/ExperienceEducation";
import FeaturedProjects from "@/components/FeaturedProjects";
import ResumeSection from "@/components/Resume/ResumeSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RobotWelcome from "@/components/Welcome/RobotWelcome";
import { getResumesWithAvailability } from "@/lib/resumes";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "RAMKISHOR M B | Full-Stack Developer & Software Engineer",
  },
  description:
    "Full-Stack Developer and Software Engineering undergraduate at SRM Institute of Science & Technology. Interested in backend development, React, Python, FastAPI, databases, cloud technologies, and intelligent software systems.",
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "RAMKISHOR M B | Full-Stack Developer & Software Engineer",
    description:
      "Software engineering case studies: CLAVE, ForgeSight, RHYTHM — TRACE, FraudGuard, and BioChemX.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAMKISHOR M B | Full-Stack Developer & Software Engineer",
    description:
      "Full-Stack Developer & Software Engineer · B.Tech CSE (Medical Engineering), SRM Tiruchirappalli · Class of 2028.",
    images: ["/opengraph-image"],
  },
};

export default function Page() {
  const resumes = getResumesWithAvailability();

  return (
    <>
      <RobotWelcome />
      <div className="flex flex-col gap-6 sm:gap-8">
        <Hero />
        <About />
        <Techstack />
        <ExperienceEducation />
        <FeaturedProjects />
        <ResumeSection categories={resumes} />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
