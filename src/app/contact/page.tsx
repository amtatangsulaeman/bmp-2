import type { Metadata } from "next";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kontak — PT Bintang Meranti Persada",
  description:
    "Hubungi PT Bintang Meranti Persada untuk kebutuhan pengangkutan dan transshipment batubara menggunakan Floating Crane di kawasan KPC Tanjung Bara, Sangatta.",
};

export default function ContactPage() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <Contact />
      <Footer />
    </main>
  );
}
