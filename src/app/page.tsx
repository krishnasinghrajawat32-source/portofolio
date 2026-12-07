import { getPortfolioAssets } from "@/lib/assets";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const assets = getPortfolioAssets();

  return (
    <>
      <Hero
        portraitSrc={assets.portraitSrc}
        resumeHref={assets.resumeHref}
      />
      <About />
      <Skills />
      <Projects desktopScreenshotSrc={assets.apnaGharDesktopSrc} />
      <Education />
      <Approach />
      <Contact />
      <Footer />
    </>
  );
}
