"use client";

import { useState } from "react";
import {
  useSignAndExecuteTransaction,
  useCurrentAccount,
  useSuiClientQuery,
} from "@mysten/dapp-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Transaction } from "@mysten/sui/transactions";

// Component to send SUI tokens to recipient addresses via user's connected wallet
export function SendTransaction() {
  const account = useCurrentAccount();
  const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction();
  const { refetch } = useSuiClientQuery(
    "getBalance",
    { owner: account?.address || "" },
    { enabled: !!account }
  );

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [lastDigest, setLastDigest] = useState<string | null>(null);

  const handleSend = () => {
    //validators
    if (!recipient || !amount) {
      toast.error("Validation Failed", {
        description: "Please enter both recipient address and amount",
      });
      return;
    }

    const amountNum = parseFloat(amount);
    if (amountNum <= 0 || isNaN(amountNum)) {
      toast.error("Invalid Amount", {
        description: "Amount must be greater than 0",
      });
      return;
    }

    if (!recipient.startsWith("0x") || recipient.length !== 66) {
      toast.error("Invalid Address", {
        description: "Recipient must be a valid Sui address (0x...)",
      });
      return;
    }

    //transaction processes
    setIsPending(true);

    const tx = new Transaction();
    // Convert amount to mist (1 SUI = 10^9 mist)
    const amountInMist = Math.floor(amountNum * 1_000_000_000);

    // Split gas coin to use required amount for transfer
    const [coin] = tx.splitCoins(tx.gas, [amountInMist]);
    tx.transferObjects([coin], recipient);

    // Execute signing and transaction sending
    signAndExecuteTransaction(
      {
        transaction: tx,
      },
      {
        onSuccess: (result) => {
          console.log("Transaction successful:", result);
          toast.success("Transaction Successful!", {
            description: `Digest: ${result.digest}`,
          });
          setLastDigest(result.digest);

          setRecipient("");
          setAmount("");
          setIsPending(false);

          // Refetch updated user balance
          setTimeout(() => {
            refetch();
          }, 1000); // Wait 1 seconds for blockchain to update
        },
        onError: (error) => {
          console.error("Transaction failed:", error);
          toast.error("Transaction Failed", {
            description: error.message,
          });
          setIsPending(false);
        },
      }
    );
  };

  if (!account) {
    return (
      <div className="text-center text-muted-foreground">
        <p>Please connect your wallet first</p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        handleSend();
      }}
    >
      <div>
        <Label htmlFor="recipient" className="mb-2 block">
          Recipient Address
        </Label>
        <Input
          id="recipient"
          placeholder="0x..."
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          disabled={isPending}
          className="mb-1"
        />
        <p className="text-xs text-muted-foreground">
          Enter a valid Sui address (66 characters starting with 0x)
        </p>
      </div>
      <div>
        <Label htmlFor="amount" className="mb-2 block">
          Amount (SUI)
        </Label>
        <Input
          id="amount"
          type="number"
          step="0.001"
          min="0"
          placeholder="0.1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={isPending}
        />
      </div>
      {lastDigest && (
        <div className="text-xs text-green-700 bg-green-50 rounded p-2">
          Last transaction digest:{" "}
          <span className="font-mono break-all">{lastDigest}</span>
        </div>
      )}
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Sending..." : "Send Transaction"}
      </Button>
      {isPending && (
        <div className="text-xs text-yellow-700 bg-yellow-50 rounded p-2 text-center">
          Transaction Pending... Please approve in your wallet
        </div>
      )}
    </form>
  );
}
