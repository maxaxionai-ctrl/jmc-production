import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JMC Production & Monetization Tools | Music, Events & Digital Media",
  description:
    "Official Music Production, Live Wedding & Cultural Events Booking (All India), and YouTube, Facebook & Instagram Monetization Support by Bhikha Khan Juneja, Jodhpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#07060B] text-[#F6F2EA]">{children}</body>
    </html>
  );
}
