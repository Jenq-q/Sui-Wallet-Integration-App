import type { Metadata } from "next";
import "./globals.css";
import { SuiProvider } from "@/providers/sui-provider";
import { Toaster } from "@/components/ui/sonner";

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
      <body>
        <SuiProvider>
          {children}
          <Toaster />
        </SuiProvider>
      </body>
    </html>
  );
}
