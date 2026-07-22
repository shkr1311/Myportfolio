import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { BackToTop } from "@/components/ui/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05070A",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.title,
    template: "%s | " + siteConfig.name,
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.seo.url,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.seo.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
    creator: siteConfig.seo.twitterHandle,
  },
  metadataBase: new URL("https://krishnasharma.dev"), // Fallback for production URL
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased`} suppressHydrationWarning>
      <body className="bg-bg-primary text-text-primary min-h-screen selection:bg-accent/25 selection:text-text-primary overflow-x-hidden font-sans">
        <AnimationProvider>
          <NoiseOverlay />
          <CustomCursor />
          <Header />
          <main className="relative flex min-h-screen flex-col">{children}</main>
          <Footer />
          <BackToTop />
        </AnimationProvider>
      </body>
    </html>
  );
}
