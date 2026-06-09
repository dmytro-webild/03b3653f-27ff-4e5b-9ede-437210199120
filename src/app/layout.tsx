import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'EuskalSec | Tratamientos Antihumedad Bilbao y Vizcaya',
  description: 'EuskalSec, tu empresa de antihumedades en Barakaldo, Vizcaya. Expertos en humedad por capilaridad, condensación y filtraciones. Diagnóstico gratuito y garantía escrita.',
  keywords: ["empresa antihumedades Bilbao, tratamiento humedad por capilaridad Vizcaya, soluciones humedades Barakaldo, impermeabilización sótanos País Vasco, humedad condensación, filtraciones laterales"],
  openGraph: {
    "title": "EuskalSec | Tratamientos Antihumedad Bilbao y Vizcaya",
    "description": "Expertos en humedad por capilaridad, condensación y filtraciones. Diagnóstico gratuito y garantía escrita.",
    "url": "https://euskalsec.com",
    "siteName": "EuskalSec",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/full-shot-roommates-laying-floor_23-2149395657.jpg",
        "alt": "Interior de vivienda libre de humedad"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "EuskalSec | Tratamientos Antihumedad Bilbao y Vizcaya",
    "description": "Expertos en humedad por capilaridad, condensación y filtraciones. Diagnóstico gratuito y garantía escrita.",
    "images": [
      "http://img.b2bpic.net/free-photo/full-shot-roommates-laying-floor_23-2149395657.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
