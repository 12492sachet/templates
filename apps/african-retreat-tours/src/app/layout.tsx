import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "African Retreat Tours | Kenya Wildlife Safaris & Mission Trips",
  description: "Premier Kenya-based safari operator. Affordable wildlife safaris & life-changing short-term mission travel trips in Kenya & East Africa. Book your safari or mission trip today.",
  keywords: "Kenya safari, wildlife safari, mission trips Kenya, African Retreat Tours, Masai Mara, Amboseli, Nairobi safari",
  openGraph: {
    title: "African Retreat Tours | Kenya Wildlife Safaris & Mission Trips",
    description: "Journey with purpose in the Heart of Africa. Wildlife safaris & mission trips in Kenya & East Africa.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased min-h-screen flex flex-col bg-[#f5f7fa] text-[#141824]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
