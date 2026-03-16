import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shupe Construction & Landscaping | Treasure Valley, Idaho",
  description:
    "Premium construction and landscaping services in Boise, Eagle, and Meridian, Idaho. 10+ years experience. Licensed & insured. Owner-operated. Free estimates.",
  keywords:
    "landscaping, construction, Boise, Eagle, Meridian, Idaho, Treasure Valley, fencing, decks, lawn maintenance, snow removal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@300;400;600;700&family=Playfair+Display:ital@0;1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="overflow-x-hidden">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
