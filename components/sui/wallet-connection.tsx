"use client";

import { useEffect, useState, useRef } from "react";
import {
  useCurrentWallet,
  useCurrentAccount,
  useSuiClientQuery,
} from "@mysten/dapp-kit";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function WalletConnection() {
  const { currentWallet, connectionStatus } = useCurrentWallet();
  const account = useCurrentAccount();
  const router = useRouter();
  const prevAddressRef = useRef<string | null>(null);

  const {
    data: balance,
    isLoading,
    error,
  } = useSuiClientQuery(
    "getBalance",
    { owner: account?.address || "" },
    { enabled: !!account }
  );

  const [network, setNetwork] = useState("Unknown Network");
  const chainId = currentWallet?.chains?.[0];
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
    <section>
      <h3>Connected Wallet</h3>

      <div>
        <label>Wallet</label>
        <p>{currentWallet?.name || "Unknown Wallet"}</p>
      </div>

      <div>
        <label>Address</label>
        <p>{account?.address}</p>
      </div>

      <div>
        <label>Network</label>
        <p>
          {network} //doesn't change network through slush as the chains don't
          update; got it working once somehow but forgot how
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
    </section>
  );
}
