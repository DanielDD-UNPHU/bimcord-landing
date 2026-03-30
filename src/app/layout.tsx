import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BIMCORD | Plataforma de Gestión para Construcción e Inmobiliaria",
  description:
    "Software todo-en-uno para desarrolladores inmobiliarios y empresas de construcción. Gestiona proyectos, ventas, contabilidad e ingeniería en una sola plataforma.",
  keywords: [
    "CRM construcción",
    "gestión inmobiliaria",
    "software construcción",
    "ERP inmobiliario",
    "gestión de proyectos",
    "ventas inmobiliarias",
    "contabilidad construcción",
  ],
  openGraph: {
    title: "BIMCORD | Plataforma de Gestión para Construcción e Inmobiliaria",
    description:
      "Software todo-en-uno para desarrolladores inmobiliarios y empresas de construcción.",
    type: "website",
    locale: "es_LA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
