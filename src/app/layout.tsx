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
  title: "Abhilash Guvvala | Interactive 3D Portfolio",
  description:
    "A premium interactive portfolio for Abhilash Guvvala showcasing immersive 3D motion, polished design, and futuristic developer storytelling.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Abhilash Guvvala | Interactive 3D Portfolio",
    description:
      "A premium interactive portfolio for Abhilash Guvvala showcasing immersive 3D motion and modern developer storytelling.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-slate-950 text-slate-100`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
