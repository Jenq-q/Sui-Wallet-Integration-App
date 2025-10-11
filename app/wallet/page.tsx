"use client";

import { ConnectButton } from "@mysten/dapp-kit";
import { WalletConnection } from "@/components/sui/wallet-connection";
import { SendTransaction } from "@/components/sui/send-transaction";
import { SuiSignIn } from "@/components/sui/sui-sign-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Main wallet page displaying wallet connection, send transaction, and SSO login sections
export default function WalletPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-slate-800 via-white-700 via-white-600 via-white-300 via-white-100 to-slate-10">
      {/* Header with app title and Connect wallet button */}
      <div className="flex w-full max-w-4xl mx-auto items-center justify-between py-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-1 text-white">
            Sui Wallet Integration App
          </h1>
          <p className="text-lg md:text-xl font-semibold text-gray-800 italic">
            Wallet Connection Method
          </p>
        </div>
        <div>
          <ConnectButton />
        </div>
      </div>

      <div className="w-full max-w-2xl mx-auto flex flex-col gap-8 pb-12">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Wallet Details</CardTitle>
          </CardHeader>
          <CardContent>
            <WalletConnection />
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Send SUI</CardTitle>
          </CardHeader>
          <CardContent>
            <SendTransaction />
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Sui SSO Login</CardTitle>
          </CardHeader>
          <CardContent>
            <SuiSignIn />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
