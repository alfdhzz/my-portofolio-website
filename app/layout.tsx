import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alif Fajdhan Yudhistiro — Fullstack Web Developer",
  description:
    "Portfolio of Alif Fajdhan Yudhistiro, Informatics Engineering Student and Fullstack Web Developer crafting modern web applications.",
  openGraph: {
    title: "Alif Fajdhan Yudhistiro — Fullstack Web Developer",
    description:
      "Informatics Engineering Student & Fullstack Web Developer based in Bekasi, Indonesia.",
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
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased scroll-smooth overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-foreground flex flex-col font-sans transition-colors duration-300 overflow-x-hidden selection:bg-primary selection:text-background"
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main className="flex-grow overflow-x-hidden">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
