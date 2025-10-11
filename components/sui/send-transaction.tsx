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

    const amountInMist = Math.floor(amountNum * 1_000_000_000);

    const [coin] = tx.splitCoins(tx.gas, [amountInMist]);
    tx.transferObjects([coin], recipient);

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
      <div>
        <h1>Send SUI Transaction</h1>

        <div>
          <p>Please connect your wallet first</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>Send SUI</h1>
      <div>
        <div>
          <Label htmlFor="recipient">Recipient Address</Label>
          <Input
            id="recipient"
            placeholder="0x..."
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            disabled={isPending}
          />
          <p>Enter a valid Sui address (66 characters starting with 0x)</p>
        </div>

        <div>
          <Label htmlFor="amount">Amount (SUI)</Label>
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
          <div>
            <p>Last transaction digest: {lastDigest}</p>
          </div>
        )}

        <Button onClick={handleSend} disabled={isPending}>
          {isPending ? "Sending..." : "Send Transaction"}
        </Button>

        {isPending && (
          <div>
            <p>Transaction Pending...</p>
            <p>Please approve in your wallet</p>
          </div>
        )}
      </div>
    </div>
  );
}
