"use client";

import {
  ConnectButton,
  useCurrentWallet,
  useCurrentAccount,
  useSuiClientQuery,
} from "@mysten/dapp-kit";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardContent, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";

export function WalletConnection() {
  const { currentWallet, connectionStatus } = useCurrentWallet();
  const account = useCurrentAccount();

  const {
    data: balance,
    isLoading,
    error,
  } = useSuiClientQuery(
    "getBalance",
    { owner: account?.address || "" },
    { enabled: !!account }
  );

  //needs fix
  // const [network, setNetwork] = useState("Unknown Network");

  // useEffect(() => {
  //   const chainId = currentWallet?.chains?.[0];
  //   if (!chainId) {
  //     setNetwork("Unknown Network");
  //   } else if (chainId.includes("mainnet")) {
  //     setNetwork("Sui Mainnet");
  //   } else if (chainId.includes("testnet")) {
  //     setNetwork("Sui Testnet");
  //   } else if (chainId.includes("devnet")) {
  //     setNetwork("Sui Devnet");
  //   } else {
  //     setNetwork(chainId);
  //   }
  // }, [currentWallet?.chains?.[0]]);

  // Only notify on account changes
  useEffect(() => {
    if (account) {
      toast.success("Account Connected", {
        description: `Connected to ${account.address.slice(
          0,
          6
        )}...${account.address.slice(-4)}`,
      });
    } else if (connectionStatus === "disconnected") {
      toast.info("Account Disconnected", {
        description: "Your wallet has been disconnected",
      });
    }
  }, [account?.address, connectionStatus]);

  if (!account) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Step 1: Connect Wallet</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Connect your Sui-compatible wallet to get started</p>
          <ConnectButton />

          {connectionStatus === "disconnected" && (
            <div>
              <p>No wallet detected or connection rejected</p>
              <p>
                Please install Sui Wallet, Ethos, or Suiet browser extension
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connected Wallet</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          <label>Wallet</label>
          <p>{currentWallet?.name || "Unknown Wallet"}</p>
        </div>

        <div>
          <label>Address</label>
          <p>{account.address}</p>
        </div>

        <div>
          <label>Network</label>
          <p>
            {(() => {
              const chainId = currentWallet?.chains?.[0];
              if (!chainId) return "Unknown Network";
              if (chainId.includes("mainnet")) return "Sui Mainnet";
              if (chainId.includes("testnet")) return "Sui Testnet";
              if (chainId.includes("devnet")) return "Sui Devnet";
              return chainId;
            })()}
          </p>
        </div>

        <div>
          <label>SUI Balance</label>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>Error loading balance</p>
          ) : (
            <p>
              {(Number(balance?.totalBalance || 0) / 1_000_000_000).toFixed(4)}{" "}
              SUI
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
