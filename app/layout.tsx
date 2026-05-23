import type { Metadata } from "next";
import { Literata, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const literata = Literata({
  variable: "--font-literal",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Natural Baby — The Softest Touch",
  description:
    "Premium organic baby skincare. Thoughtfully crafted for the purest skin. Discover gentle care rooted in nature.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${literata.variable} ${plusJakartaSans.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
