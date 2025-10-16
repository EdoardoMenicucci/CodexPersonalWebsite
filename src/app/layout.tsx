import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Edoardo B. | Full Stack Developer",
  description:
    "Sito personale di Edoardo B., sviluppatore full stack formato al bootcamp Boolean e attualmente in Altesia sull'ecosistema Microsoft.",
  keywords: [
    "Edoardo",
    "Full Stack Developer",
    "Boolean",
    "Altesia",
    "Angular",
    "Vue",
    "Laravel",
    ".NET",
    "MySQL",
  ],
  openGraph: {
    title: "Edoardo B. | Full Stack Developer",
    description:
      "Dallo sviluppo full stack con Vue, Laravel e MySQL all'ecosistema Microsoft con .NET e Angular.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
