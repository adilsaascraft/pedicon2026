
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

const siteUrl = "https://www.PEDICON2026.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "PEDICON 2026 | Official Certificate Download Portal",
    template: "%s | PEDICON 2026",
  },

  description:
    "Official PEDICON 2026 certificate download portal. Access and download your Poster Presentation, Paper Presentation, and GMC certificates for the 75th Annual Conference of PEDICON, held in Ahmedabad, Gujarat, from 9–13 December 2026.",

  applicationName: "PEDICON 2026 Certificate Portal",

  keywords: [
    "PEDICON 2026",
    "PEDICON 2026 certificates",
    "PEDICON certificate download",
    "PEDICON 2026 certificate download",
    "PEDICON Ahmedabad 2026",
    "75th Annual Conference PEDICON",
    "PEDICON poster presentation certificate",
    "PEDICON paper presentation certificate",
    "PEDICON GMC certificate",
    "medical conference certificates India",
    "official PEDICON certificate portal",
    "PEDICON 2026 Ahmedabad Gujarat",
  ],

  authors: [
    {
      name: "PEDICON 2026 Organizing Committee",
    },
  ],

  creator: "PEDICON 2026 Organizing Committee",
  publisher: "PEDICON 2026",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "PEDICON 2026",
    title: "PEDICON 2026 | Official Certificate Download Portal",
    description:
      "Official portal to access and download PEDICON 2026 Poster Presentation, Paper Presentation, and GMC certificates.",
    images: [
      {
        url: "https://www.PEDICON2026.com/assets/images/banner-2.jpg",
        width: 1200,
        height: 630,
        alt: "PEDICON 2026 - 75th Annual Conference",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PEDICON 2026 | Certificate Download Portal",
    description:
      "Official PEDICON 2026 certificate download portal. Access your conference certificates online.",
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
