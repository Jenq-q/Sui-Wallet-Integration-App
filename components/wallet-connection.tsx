"use client";

import {
  ConnectButton,
  useCurrentWallet,
  useCurrentAccount,
  useSuiClientQuery,
} from "@mysten/dapp-kit";
import { useEffect } from "react";
import { Card, CardTitle, CardContent, CardHeader } from "./ui/card";
import { toast } from "sonner";

export function WalletConnection() {
  const { currentWallet, connectionStatus } = useCurrentWallet();
  const account = useCurrentAccount();

  const {
    data: balance,
    isLoading,
    isError,
    error,
  } = useSuiClientQuery(
    "getBalance",
    { owner: account?.address || "" },
    { enabled: !!account }
  );

  useEffect(() => {
    if (isError && error) {
      toast.error(`Error fetching balance: ${error.message}`);
    }
    if (connectionStatus === "disconnected") {
      toast.info("Please connect your wallet.");
    }
  }, [isError, error, connectionStatus]);

  // Listen for account changes
  useEffect(() => {
    if (account) {
      toast.success("Account Connected", {
        description: `Connected to ${account.address.slice(
          0,
          6
        )}...${account.address.slice(-4)}`,
      });
    } else {
      toast.info("Account Disconnected", {
        description: "Your wallet has been disconnected",
      });
    }
  }, [account?.address]);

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
          <p>Testnet</p>
        </div>

        <div>
          <label>SUI Balance</label>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>Error loading balance</p>
          ) : (
            //MIST to SUI conversion
            <p>
              {(Number(balance?.totalBalance || 0) / 1_000_000_000).toFixed(4)}{" "}
              SUI
            </p>
          )}
        </div>

        <ConnectButton />
      </CardContent>
    </Card>
  );
}
