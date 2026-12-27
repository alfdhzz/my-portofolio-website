import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alif Fajdhan Yudhistiro — Software Engineer & Streamer",
  description:
    "Portfolio of Alif Fajdhan Yudhistiro — Software Engineer, AI-Assisted Development practitioner, and Streamer based in Bekasi, Indonesia.",
  openGraph: {
    title: "Alif Fajdhan Yudhistiro — Software Engineer & Streamer",
    description:
      "Software Engineer, AI-Assisted Development, and Streamer based in Bekasi, Indonesia.",
    url: "https://alif-portfolio.vercel.app",
    siteName: "AFY Portfolio",
    locale: "id_ID",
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
      lang="id"
      className={`${dmSans.variable} ${manrope.variable} antialiased scroll-smooth overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-foreground flex flex-col font-sans transition-colors duration-300 overflow-x-hidden selection:bg-primary selection:text-background"
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="afy-theme-v2">
          <Navbar />
          <main className="flex-grow overflow-x-hidden">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
