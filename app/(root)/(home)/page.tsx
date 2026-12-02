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
  title: "Home",
  description:
    "RAMKISHOR M B — B.Tech CSE (Medical Engineering) at SRM Institute of Science & Technology, Trichy (CGPA 9.54/10). Focus in AI, computer vision, robotics, and embedded systems.",
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "RAMKISHOR M B — AI, Robotics & Embedded Systems Engineer",
    description:
      "Featured engineering work: ForgeSight, CLAVE, RHYTHM — TRACE, FraudGuard, BioChemX, and RoboTraverse.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAMKISHOR M B — AI, Robotics & Embedded Systems Engineer",
    description:
      "B.Tech CSE (Medical Engineering), SRM Trichy · CGPA 9.54/10 · AI, Robotics & Embedded Systems.",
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <About />
          <Techstack />
        </div>
        <ExperienceEducation />
        <FeaturedProjects />
        <ResumeSection categories={resumes} />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
