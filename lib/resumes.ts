import fs from "node:fs";
import path from "node:path";
import { resumeCategories } from "@/constants/resumes";
import type { ResumeCategoryWithStatus } from "@/types/portfolio";

const PUBLIC_DIR = path.join(process.cwd(), "public");

function isResumePdfPresent(publicRelativePath: string): boolean {
  const normalized = publicRelativePath.replace(/^\/+/, "");
  const fullPath = path.resolve(PUBLIC_DIR, normalized);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    return false;
  }
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

export function getResumesWithAvailability(): ResumeCategoryWithStatus[] {
  return resumeCategories.map((category) => ({
    ...category,
    variants: category.variants.map((variant) => ({
      ...variant,
      available: Boolean(variant.externalUrl) || isResumePdfPresent(variant.filePath),
    })),
  }));
}
