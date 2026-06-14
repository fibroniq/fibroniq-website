import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "FIBRONIQ — Architects of Innovation",
    template: "%s | FIBRONIQ",
  },
  description:
    "FIBRONIQ, entreprise marocaine intégrée spécialisée en contracting, génie civil, solutions techniques, CVC, sécurité, énergie et maintenance. Vos projets complexes, livrés par un seul partenaire.",
  keywords: [
    "contracting Maroc",
    "génie civil Marrakech",
    "courant faible Maroc",
    "data center Maroc",
    "CVC Marrakech",
    "énergie solaire Maroc",
    "maintenance technique Maroc",
    "FIBRONIQ",
  ],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://fibroniq.net",
    siteName: "FIBRONIQ",
    title: "FIBRONIQ — Architects of Innovation",
    description:
      "Entreprise marocaine intégrée : contracting, ingénierie technique, sécurité, CVC, énergie et maintenance.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
