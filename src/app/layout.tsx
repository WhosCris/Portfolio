import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import WelcomeIntro from "@/components/WelcomeIntro";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Cristian Ibarra — Backend & Systems",
  description:
    "Portafolio de Cristian Ibarra: backend, APIs, automatización y liderazgo técnico.",
  openGraph: {
    title: "Cristian Ibarra — Backend & Systems",
    description: "Backend, APIs, automatización y liderazgo técnico.",
    locale: "es_CL",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0b0d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <WelcomeIntro />
        {children}
      </body>
    </html>
  );
}
