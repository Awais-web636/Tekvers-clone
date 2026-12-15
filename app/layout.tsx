import type { Metadata } from "next";
import { Outfit, Geist_Mono, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { GsapEffects } from "@/components/layout/GsapEffects";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

// The live tekvers.com maps its --font-geist-sans variable to Outfit, so the same face is used here.
const geistSans = Outfit({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300", "400", "500", "600"] });

export const metadata: Metadata = {
  title: { default: "TEKVERS | AI, Software & Cloud Engineering Partner", template: "%s | TEKVERS" },
  description: "Tekvers is a full-service technology agency building AI, software, ERP, and cloud products for ambitious companies.",
  icons: { icon: "/icon.svg" },
  metadataBase: new URL("https://www.tekvers.com"),
  openGraph: {
    title: "TEKVERS | AI, Software & Cloud Engineering Partner",
    description: "Secure, production-ready systems that cut manual work and compound in value as you grow.",
    url: "https://www.tekvers.com",
    siteName: "TEKVERS",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${jost.variable}`}>
      <body suppressHydrationWarning>
        <AuthProvider>
          <Header />
          <main>
            <GsapEffects />
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </AuthProvider>
      </body>
    </html>
  );
}
