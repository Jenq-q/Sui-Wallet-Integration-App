"use client";

import { useEffect, useState, useRef } from "react";
import {
  useCurrentWallet,
  useCurrentAccount,
  useSuiClientQuery,
} from "@mysten/dapp-kit";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

// Displays current wallet and account details, including SUI balance and network info
export function WalletConnection() {
  const { currentWallet } = useCurrentWallet();
  const account = useCurrentAccount();
  const router = useRouter();
  const prevAddressRef = useRef<string | null>(null);

  // Query balance from the blockchain for the connected account
  const {
    data: balance,
    isLoading,
    error,
  } = useSuiClientQuery(
    "getBalance",
    { owner: account?.address || "" },
    { enabled: !!account }
  );

  // Determine network name based on chainId
  const [network, setNetwork] = useState("Unknown Network");
  const chainId = currentWallet?.chains?.[0];
  useEffect(() => {
    console.log("All chains available from wallet:", currentWallet?.chains);
  }, [currentWallet]);

  useEffect(() => {
    console.log("chainId changed:", chainId);
    if (!chainId) {
      setNetwork("Unknown Network");
    } else if (chainId.includes("mainnet")) {
      setNetwork("Sui Mainnet");
    } else if (chainId.includes("testnet")) {
      setNetwork("Sui Testnet");
    } else if (chainId.includes("devnet")) {
      setNetwork("Sui Devnet");
    } else {
      setNetwork(chainId);
    }
  }, [chainId]);

  // Monitor account changes and trigger toast notifications and redirection
  useEffect(() => {
    if (!account) {
      if (prevAddressRef.current) {
        toast.info("Account Disconnected");
      }
      prevAddressRef.current = null;
      router.push("/");
    } else {
      if (!prevAddressRef.current) {
        toast.success("Account Connected", {
          description:
            account.address.slice(0, 6) + "..." + account.address.slice(-4),
        });
      } else if (account.address !== prevAddressRef.current) {
        toast.success("Account Changed");
      }
      prevAddressRef.current = account.address;
    }
  }, [account?.address]);

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-xs uppercase text-muted-foreground">
          Wallet
        </Label>
        <div className="font-medium">
          {currentWallet?.name || "Unknown Wallet"}
        </div>
      </div>
      <div>
        <Label className="text-xs uppercase text-muted-foreground">
          Address
        </Label>
        <div className="font-mono break-all">{account?.address}</div>
      </div>
      <div>
        <Label className="text-xs uppercase text-muted-foreground">
          Network
        </Label>
        <div>
          {network}{" "}
          <div className="text-sm md:text-sm font-thin text-gray-800 italic">
            Testnet //doesn&apos;t change network through slush as the chains
            don&apos;t update, the chains always have all four networks all the time; got it working once somehow but forgot how
          </div>
        </div>
      </div>
      <div>
        <Label className="text-xs uppercase text-muted-foreground">
          SUI Balance
        </Label>
        {isLoading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-red-600">Error loading balance</div>
        ) : (
          <div className="font-semibold">
            {(Number(balance?.totalBalance || 0) / 1_000_000_000).toFixed(4)}{" "}
            SUI
          </div>
        )}
      </div>
    </div>
  );
}
