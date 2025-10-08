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

  if (!account) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Step 1: Connect Wallet</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Connect your Sui-compatible wallet to get started
          </p>
          <ConnectButton />

          {connectionStatus === "disconnected" && (
            <div className="text-sm text-amber-600 bg-amber-50 p-3 rounded-md">
              <p className="font-medium">
                No wallet detected or connection rejected
              </p>
              <p className="text-xs mt-1">
                Please install Sui Wallet, Ethos, or Suiet browser extension
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
}
