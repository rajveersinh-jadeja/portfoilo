import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajveer | Full Stack & AI Product Engineer",
  description:
    "Portfolio of Rajveer - Crafting high-performance web applications, AI systems, and modern digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased scroll-smooth selection:bg-zinc-900 selection:text-white",
        inter.variable,
        jakarta.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-[#fafaf9] text-zinc-900 selection:bg-zinc-900 selection:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
