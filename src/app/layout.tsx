import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Brayan Basurto · Desarrollador Fullstack",
  description:
    "Portafolio de Brayan Basurto, desarrollador Fullstack: Go, PostgreSQL, React, Next.js, TypeScript y Flutter.",
  openGraph: {
    title: "Brayan Basurto · Desarrollador Fullstack",
    description: "APIs en Go sobre PostgreSQL, frontends en Next.js y apps en Flutter.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
