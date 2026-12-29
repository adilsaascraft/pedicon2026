
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.MP PEDICON 20262026.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "MP PEDICON 2026 2026 | Official Certificate Download Portal",
    template: "%s | MP PEDICON 2026 2026",
  },

  description:
    "Official MP PEDICON 2026 2026 certificate download portal. Access and download your Poster Presentation, Paper Presentation, and GMC certificates for the 57th Annual Conference of MP PEDICON 2026, held in Indore, MP, from 18-20 December 2026.",

  applicationName: "MP PEDICON 2026 2026 Certificate Portal",

  keywords: [
    "MP PEDICON 2026 2026",
    "MP PEDICON 2026 2026 certificates",
    "MP PEDICON 2026 certificate download",
    "MP PEDICON 2026 2026 certificate download",
    "MP PEDICON 2026 Indore 2026",
    "57th Annual Conference MP PEDICON 2026",
    "MP PEDICON 2026 poster presentation certificate",
    "MP PEDICON 2026 paper presentation certificate",
    "MP PEDICON 2026 GMC certificate",
    "medical conference certificates India",
    "official MP PEDICON 2026 certificate portal",
    "MP PEDICON 2026 2026 Indore MP",
  ],

  authors: [
    {
      name: "MP PEDICON 2026 2026 Organizing Committee",
    },
  ],

  creator: "MP PEDICON 2026 2026 Organizing Committee",
  publisher: "MP PEDICON 2026 2026",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "MP PEDICON 2026 2026",
    title: "MP PEDICON 2026 2026 | Official Certificate Download Portal",
    description:
      "Official portal to access and download MP PEDICON 2026 2026 Poster Presentation, Paper Presentation, and GMC certificates.",
    images: [
      {
        url: "https://www.MP PEDICON 20262026.com/assets/images/banner-2.jpg",
        width: 1200,
        height: 630,
        alt: "MP PEDICON 2026 2026 - 57th Annual Conference",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MP PEDICON 2026 2026 | Certificate Download Portal",
    description:
      "Official MP PEDICON 2026 2026 certificate download portal. Access your conference certificates online.",
    images: ["/assets/images/banner-2.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Medical Conference",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
