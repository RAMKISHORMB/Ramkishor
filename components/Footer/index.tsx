import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { education, profile } from "@/constants";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-4 border-t border-slate-200/80 dark:border-slate-800 pt-6 pb-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
      <div className="text-center md:text-left space-y-1">
        <p className="text-slate-800 dark:text-slate-200 font-semibold">
          {profile.name} · {education.degree}
        </p>
        <p>
          {education.institution} · Class of {education.graduationYear} · &copy;{" "}
          {year}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/#about"
          className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
        >
          About
        </Link>
        <Link
          href="/#projects"
          className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
        >
          Projects
        </Link>
        <Link
          href="/#achievements"
          className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
        >
          Achievements
        </Link>
        <Link
          href="/#education"
          className="hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
        >
          Education
        </Link>
        <Link
          href="/#home"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors text-slate-700 dark:text-slate-200"
        >
          <span>Back to Top</span>
          <ArrowUp className="size-3" />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
