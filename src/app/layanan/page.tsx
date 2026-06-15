import type { Metadata } from "next";
import Header from "@/components/Header";
import ServicesPage from "@/components/ServicesPage";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Layanan — PT Bintang Meranti Persada",
  description:
    "Layanan terintegrasi rantai pasok batubara PT Bintang Meranti Persada: operasional Floating Crane, transshipment, jasa kontraktor pertambangan, dan pengelolaan armada — lengkap dengan perizinan resmi.",
};

export default function Layanan() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <ServicesPage />
      <Footer />
    </main>
  );
}
