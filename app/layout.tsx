import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { ContactWidget } from "@/components/ui/ContactWidget";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "Akram Ait-Darhem - Portfolio",
  description: "Electrical Engineering Student | Embedded Systems & IoT Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${workSans.variable} font-sans antialiased text-[#1A1A1A] bg-white`}
      >
        <Navbar />
        <main className="min-h-screen pt-20 md:pt-24 pb-12">
          {children}
        </main>
        <ContactWidget />
      </body>
    </html>
  );
}
