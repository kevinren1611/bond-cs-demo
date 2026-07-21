import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

// Inter for body/UI, Fraunces (serif, incl. italic for the pinned pull-quote)
// for headlines — self-hosted by next/font, exposed as CSS vars consumed by
// the @theme --font-sans / --font-serif tokens in globals.css.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bond — Support",
  description:
    "A working simulation of the Bond customer success loop — portal, FAQ, Slack triage, and Linear routing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
