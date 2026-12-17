import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Results } from "@/components/Results";
import { ChessCareer } from "@/components/ChessCareer";
import { Skills } from "@/components/Skills";
import { Speaking } from "@/components/Speaking";
import { BeyondWork } from "@/components/BeyondWork";
import { EducationLanguages } from "@/components/EducationLanguages";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* 1. Hero */}
        <Hero />
        {/* 2. Results */}
        <Results />
        {/* 3. Career as the chess game */}
        <ChessCareer />
        {/* 4. All skills, grouped and shown visually */}
        <Skills />
        {/* 5. Speaking and training */}
        <Speaking />
        {/* 6. Beyond work */}
        <BeyondWork />
        {/* 7. Education and languages */}
        <EducationLanguages />
        {/* 8. Contact form and social links */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
