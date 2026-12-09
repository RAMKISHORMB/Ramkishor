import React from "react";
import Link from "next/link";
import { education, profile } from "@/constants";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-slate-200/80 dark:border-blue-500/20 pt-5 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
      <div className="text-center sm:text-left space-y-1">
        <p className="text-slate-700 dark:text-slate-300 font-semibold">
          {profile.name} · {profile.headline}
        </p>
        <p>
          SRM Institute of Science &amp; Technology · Class of{" "}
          {education.graduationYear} · &copy; {year} {profile.name}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded px-1.5 py-0.5 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
        >
          GitHub
        </Link>
        <Link
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded px-1.5 py-0.5 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
        >
          LinkedIn
        </Link>
        <Link
          href={`mailto:${profile.email}`}
          className="rounded px-1.5 py-0.5 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
        >
          Email
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
