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
      <body className="overflow-x-hidden">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
