import React from "react";
import Link from "next/link";
import { education, profile } from "@/constants";

const Footer = () => {
  return (
    <footer className="mt-8 border-t border-slate-200/80 dark:border-blue-500/20 pt-5 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
      <p className="text-center sm:text-left">
        {profile.name} · {profile.headline} · {education.institution}
      </p>
      <div className="flex items-center gap-4">
        <Link
          href={`mailto:${profile.email}`}
          className="rounded px-1 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
        >
          Email
        </Link>
        <Link
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded px-1 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
        >
          GitHub
        </Link>
        <Link
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded px-1 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
        >
          LinkedIn
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
