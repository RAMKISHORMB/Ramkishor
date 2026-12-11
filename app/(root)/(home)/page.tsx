import type { Metadata } from "next";
import SunIntroOverlay from "@/components/hero/SunIntroOverlay";
import EditorialHero from "@/components/hero/EditorialHero";
import VisualArchiveSphere from "@/components/archive/VisualArchiveSphere";
import SignatureAchievementsSection from "@/components/signature-achievements/SignatureAchievementsSection";
import EditorialAbout from "@/components/about/EditorialAbout";
import SpecializationsSection from "@/components/specializations/SpecializationsSection";
import TechnicalSkills from "@/components/skills/TechnicalSkills";
import EditorialExperience from "@/components/experience/EditorialExperience";
import CaseStudiesSection from "@/components/projects/CaseStudiesSection";
import AchievementsEducationSection from "@/components/achievements/AchievementsEducation";
import CurrentlyExploring from "@/components/exploring/CurrentlyExploring";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  title: {
    absolute:
      "RAMKISHOR M B | AI, Robotics, Computer Vision & Full-Stack Portfolio",
  },
  description:
    "Engineering portfolio of RAMKISHOR M B — CSE (Medical Engineering) at SRM Institute of Science and Technology (Class of 2028), focused on AI, robotics simulation, computer vision, and full-stack software.",
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title:
      "RAMKISHOR M B | AI, Robotics, Computer Vision & Full-Stack Portfolio",
    description:
      "Interactive engineering portfolio across autonomous simulation, industrial computer vision, biomedical signals, and full-stack software.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAMKISHOR M B | Engineering Portfolio",
    description:
      "CSE (Medical Engineering) · SRM Institute of Science and Technology · Class of 2028 · CGPA 9.54/10.",
    images: ["/opengraph-image"],
  },
};

export default function Page() {
  return (
    <>
      <SunIntroOverlay />
      <div className="flex flex-col">
        <EditorialHero />
        <VisualArchiveSphere />
        <SignatureAchievementsSection />
        <EditorialAbout />
        <SpecializationsSection />
        <TechnicalSkills />
        <EditorialExperience />
        <CaseStudiesSection />
        <AchievementsEducationSection />
        <CurrentlyExploring />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
