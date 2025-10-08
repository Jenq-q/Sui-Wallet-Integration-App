import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SuiProvider } from "@/providers/sui-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sui-Wallet-Integration-App",
  description:
    "React-based web application that integrates a Sui blockchain wallet and enables basic wallet interactions, transactions, and login functionality using Sui SSO (Single Sign-On) on the Sui Testnet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SuiProvider>
          {children}
          <Toaster />
        </SuiProvider>
      </body>
    </html>
  );
}
