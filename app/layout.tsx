import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vyrex.com.ng"),

  title: {
    default: "VYREX – Learn Mobile Video Editing Online",
    template: "%s | VYREX",
  },

  description:
    "Learn mobile video editing with practical online courses on VYREX. Build your editing skills from beginner to advanced with structured lessons and flexible 50/50 payment options.",

  applicationName: "VYREX",

  keywords: [
    "VYREX",
    "mobile video editing",
    "learn video editing online",
    "video editing courses",
    "CapCut tutorials",
    "video editing for beginners",
    "advanced video editing",
    "video editing courses in Nigeria",
  ],

  openGraph: {
    title: "VYREX – Learn Mobile Video Editing Online",
    description:
      "Build your mobile video-editing skills with practical, structured online courses on VYREX.",
    url: "https://www.vyrex.com.ng",
    siteName: "VYREX",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "VYREX – Learn Mobile Video Editing Online",
    description:
      "Learn mobile video editing with practical courses designed to help you improve your skills.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* load paystack script */}
        <Script
          src="https://js.paystack.co/v1/inline.js"
          strategy="afterInteractive"
        />
        <Navbar />
        {children}
        <Footer />
         <Analytics />
      </body>
    </html>
  );
}
