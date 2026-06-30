import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import AppLayout from "@/component/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const baseUrl = "https://sardersafabinsalam.com";

export const metadata: Metadata = {
  title: {
    default: "Sarder Safa Bin Salam | Software Engineer",
    template: "%s | Sarder Safa Bin Salam",
  },
  description:
    "Software Engineer with 5 years of React.js & Next.js expertise. Building scalable, optimized web applications in Dhaka, Bangladesh.",
  keywords: [
    "Sarder Safa Bin Salam",
    "Software Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Dhaka",
    "Bangladesh",
    "Web Developer",
  ],
  authors: [{ name: "Sarder Safa Bin Salam" }],
  creator: "Sarder Safa Bin Salam",
  metadataBase: new URL(baseUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Sarder Safa Bin Salam",
    title: "Sarder Safa Bin Salam | Software Engineer",
    description:
      "Software Engineer with 5 years of React.js & Next.js expertise.",
    url: baseUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarder Safa Bin Salam | Software Engineer",
    description:
      "Software Engineer with 5 years of React.js & Next.js expertise.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-white">
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
