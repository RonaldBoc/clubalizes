import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tennis Club des Alizés | Le tennis pour tous en Martinique",
    template: "%s | Tennis Club des Alizés",
  },
  description:
    "Club de tennis en Martinique depuis 1998. École de tennis pour enfants et adultes, tournois, compétitions. Rejoignez notre communauté de passionnés au Lamentin.",
  keywords: [
    "tennis",
    "Martinique",
    "club tennis",
    "école tennis",
    "Le Lamentin",
    "cours tennis",
    "tournoi tennis",
    "TCAM",
  ],
  authors: [{ name: "Tennis Club des Alizés" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://tcam-martinique.fr",
    siteName: "Tennis Club des Alizés",
    title: "Tennis Club des Alizés | Le tennis pour tous en Martinique",
    description:
      "Club de tennis en Martinique depuis 1998. École de tennis pour enfants et adultes, tournois, compétitions.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tennis Club des Alizés - Martinique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tennis Club des Alizés",
    description: "Le tennis pour tous, sous les alizés - Martinique",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
