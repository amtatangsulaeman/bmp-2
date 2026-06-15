import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import ProjectsGrid from "@/components/ProjectsGrid";
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <Hero />
      <Philosophy />
      <ProjectsGrid />
      <Gallery />
      <Services />
      <Footer />
    </main>
  );
}
