"use client";

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { WalletConnection } from "@/components/sui/wallet-connection";
import { SendTransaction } from "@/components/sui/send-transaction";
import { SuiSignIn } from "@/components/sui/sui-sign-in";

export default function Home() {
  const account = useCurrentAccount();

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Sui Wallet dApp</h1>
            <p className="text-muted-foreground">
              Full Stack Developer Internship Assignment
            </p>
          </div>
          <ConnectButton />
        </div>

        {/* Main Content */}
        {!account ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2">Welcome!</h2>
              <p className="text-muted-foreground">
                Connect your Sui wallet to get started
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Step 1: Wallet Connection */}
            <WalletConnection />

            {/* Step 2: Send Transaction */}
            <SendTransaction />

            {/* Step 3: Sui SSO */}
            <div className="md:col-span-2">
              <SuiSignIn />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
