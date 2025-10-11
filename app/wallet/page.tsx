"use client";

import {
  ConnectButton,
  useCurrentAccount,
  useCurrentWallet,
} from "@mysten/dapp-kit";
import { WalletConnection } from "@/components/sui/wallet-connection";
import { SendTransaction } from "@/components/sui/send-transaction";
import { SuiSignIn } from "@/components/sui/sui-sign-in";

export default function WalletPage() {
  return (
    <main>
      <div>
        <div>
          <div>
            <h1>Sui Wallet dApp</h1>
            <p>Wallet Connection Method</p>
          </div>
          <div>
            <ConnectButton />
          </div>
        </div>

        <div>
          <WalletConnection />
          <SendTransaction />
          <div>
            <SuiSignIn />
          </div>
        </div>
      </div>
    </main>
  );
}
