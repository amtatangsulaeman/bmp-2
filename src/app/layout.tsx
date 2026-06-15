import type { Metadata } from "next";
import { Inter, Gabarito } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Brand primary typeface — Gabarito (used for headings / wordmark).
const gabarito = Gabarito({
  subsets: ["latin"],
  variable: "--font-gabarito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PT Bintang Meranti Persada — Spesialis Pengangkutan Batubara Floating Crane",
  description:
    "PT Bintang Meranti Persada mengoperasikan armada Floating Crane untuk pengangkutan dan transshipment batubara di kawasan PT Kaltim Prima Coal (KPC), Tanjung Bara, Sangatta, Kalimantan Timur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${gabarito.variable}`}>
      <body className="bg-off-white text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
