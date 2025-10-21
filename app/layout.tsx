
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Cinzel, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ForceTargetBlank from "./components/ForceTargetBlank";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzelLight = Cinzel({
  weight: ["400"],
  variable: "--font-cinzel-light",
  subsets: ["latin"],
});

const robotoLight = Roboto({
  weight: ["300"],
  variable: "--font-roboto-light",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Reflexology by Mazal | Pain Relief & Wellness",
  description: "Experience professional reflexology for pain relief, stress reduction, and holistic wellness in your area. Book your session with Reflexology by Mazal today!",
  openGraph: {
    title: 'Reflexology by Mazal | Pain Relief & Wellness',
    description: 'Experience professional reflexology for pain relief, stress reduction, and holistic wellness in your area. Book your session with Reflexology by Mazal today!',
    url: 'https://example.com',
    siteName: 'Reflexology by Mazal',
    images: [
      {
        url: 'https://example.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Reflexology by Mazal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reflexology by Mazal | Pain Relief & Wellness',
    description: 'Experience professional reflexology for pain relief, stress reduction, and holistic wellness in your area.',
    images: ['https://example.com/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        {/* Diagnostic: temporary inline style to confirm layout is applied. Remove after verification. */}
        <style>{`body { outline: 6px solid magenta !important; }`}</style>
      </head>
  <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${cinzelLight.variable} ${robotoLight.variable} antialiased`}>
        {/* JSON-LD structured data for Organization/local business - replace placeholders with real data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Reflexology by Mazal",
          "url": "https://example.com",
          "logo": "https://example.com/logo.svg",
          "telephone": "+1-555-555-5555",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "",
            "addressLocality": "",
            "addressRegion": "",
            "postalCode": "",
            "addressCountry": ""
          }
        }) }} />
        <header>
          <Navbar />
        </header>
        {/* Client script ensures anchors open in a new tab when necessary */}
        <ForceTargetBlank />
        <main className="page-container">{children}</main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
