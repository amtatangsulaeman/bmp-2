import type { Metadata } from "next";
import Header from "@/components/Header";
import AboutPage from "@/components/AboutPage";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tentang Kami — PT Bintang Meranti Persada",
  description:
    "Profil, sejarah, visi-misi, kronologi operasional, dan keunggulan PT Bintang Meranti Persada — spesialis pengangkutan batubara dengan Floating Crane di kawasan KPC Tanjung Bara, Sangatta.",
};

export default function Tentang() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <AboutPage />
      <Footer />
    </main>
  );
}
