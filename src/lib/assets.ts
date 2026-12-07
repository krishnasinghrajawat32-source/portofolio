import fs from "node:fs";
import path from "node:path";

export interface PortfolioAssets {
  resumeHref: string | null;
  portraitSrc: string | null;
  apnaGharDesktopSrc: string | null;
  apnaGharMobileSrc: string | null;
}

function findPublicAsset(candidates: string[]): string | null {
  const publicDir = path.join(process.cwd(), "public");
  for (const relativePath of candidates) {
    const cleanRelative = relativePath.replace(/^\/+/, "");
    const fullPath = path.join(publicDir, cleanRelative);
    if (fs.existsSync(fullPath)) {
      return `/${cleanRelative.replace(/\\/g, "/")}`;
    }
  }
  return null;
}

export function getPortfolioAssets(): PortfolioAssets {
  return {
    resumeHref: findPublicAsset([
      "resume.pdf",
      "Krishna_Singh_Resume.pdf",
      "docs/resume.pdf",
    ]),
    portraitSrc: findPublicAsset([
      "images/krishna-portrait.jpg",
      "images/krishna-portrait.jpeg",
      "images/krishna-portrait.png",
      "images/krishna-portrait.webp",
      "images/portrait.jpg",
      "images/portrait.png",
    ]),
    apnaGharDesktopSrc: findPublicAsset([
      "images/apna-ghar-desktop.png",
      "images/apna-ghar-desktop.jpg",
      "images/apna-ghar-desktop.webp",
    ]),
    apnaGharMobileSrc: findPublicAsset([
      "images/apna-ghar-mobile.png",
      "images/apna-ghar-mobile.jpg",
      "images/apna-ghar-mobile.webp",
    ]),
  };
}
