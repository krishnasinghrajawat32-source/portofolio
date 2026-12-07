import { FEATURED_PROJECT, NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";
import { SkylineMotif } from "./BrandMarks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-obsidian/90 pt-14 pb-10 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-surface-light">
              {PERSONAL_INFO.firstName}{" "}
              <span className="text-gold-500">{PERSONAL_INFO.lastName}</span>
            </p>
            <p className="mt-1 text-sm text-navy-300">{PERSONAL_INFO.title}</p>
            <p className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
              {PERSONAL_INFO.portfolioTagline}
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-xs font-medium text-navy-300 transition hover:text-gold-400"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-electric-300 transition hover:text-gold-400"
              >
                Apna Ghar Live
              </a>
            </nav>

            <SkylineMotif className="h-12 w-56 opacity-90 sm:h-14 sm:w-64" />
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-navy-400 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-navy-300">
            Apna Ghar &bull; Har Shehar Apna Ghar
          </p>
        </div>
      </div>
    </footer>
  );
}
