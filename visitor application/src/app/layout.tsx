import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/providers/AppShell";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ISHAH HENNA — The Art of Pure Henna",
  description:
    "Discover Ishah Henna — a premium handcrafted henna brand blending tradition with modern luxury. Explore our story, collection, and the art of pure stain.",
  keywords: [
    "henna brand",
    "bridal henna",
    "organic henna",
    "premium henna",
    "Ishah Henna",
  ],
  openGraph: {
    title: "ISHAH HENNA — The Art of Pure Henna",
    description: "Crafted naturally. Designed beautifully.",
    images: ["/logo.png"],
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
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-dark-forest font-sans text-white-smoke">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
