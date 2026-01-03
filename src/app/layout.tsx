import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "CSAP - Cybersecurity Training for Africa | AmaraTech",
  description:
    "Africa's leading cybersecurity awareness platform. Train your team. Earn certificates. Secure Africa's digital future.",
  keywords:
    "cybersecurity training, security awareness, Africa, certification, AmaraTech",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-deep-void text-muted-silver font-body">
        {children}
      </body>
    </html>
  );
}
