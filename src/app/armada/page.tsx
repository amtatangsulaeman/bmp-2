import type { Metadata } from "next";
import Header from "@/components/Header";
import FleetPage from "@/components/FleetPage";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Armada — PT Bintang Meranti Persada",
  description:
    "Spesifikasi lengkap FC Sumber 1001 & FC Sumber 1002 — armada Floating Crane PT Bintang Meranti Persada yang beroperasi di kawasan KPC Tanjung Bara, Sangatta.",
};

export default function Armada() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <FleetPage />
      <Footer />
    </main>
  );
}
