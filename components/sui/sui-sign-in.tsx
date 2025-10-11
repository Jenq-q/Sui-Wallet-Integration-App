"use client";

import { useState } from "react";
import { useCurrentAccount, useSignPersonalMessage } from "@mysten/dapp-kit";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

// Component providing Sui wallet sign-in using personal message signature for authentication
export function SuiSignIn() {
  const account = useCurrentAccount();
  const { mutate: signMessage } = useSignPersonalMessage();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authData, setAuthData] = useState<{
    address: string;
    timestamp: number;
    signature: string;
  } | null>(null); // Store authentication details (address, timestamp, and signature)
  const [isLoading, setIsLoading] = useState(false); // Loading state for signing

  // Trigger signing of personalized message to authenticate user
  const handleLogin = () => {
    if (!account) {
      toast.error("No Wallet Connected", {
        description: "Please connect your wallet first",
      });
      return;
    }

    setIsLoading(true);
    // Prepare message containing timestamp and user's address for signing
    const timestamp = Date.now();
    const message = `Sign this message to authenticate with Sui.\n\nTimestamp: ${timestamp}\nAddress: ${account.address}`;

    // Request signature of the message
    signMessage(
      { message: new TextEncoder().encode(message) },
      {
        // On success, store authentication data and update state
        onSuccess: (result) => {
          const data = {
            address: account.address,
            timestamp,
            signature: result.signature,
          };
          setAuthData(data);
          setIsAuthenticated(true);
          setIsLoading(false);

          toast.success("Login Successful!", {
            description: "You are now authenticated via Sui SSO",
          });

          console.log("Auth data:", data);
        },
        onError: (error) => {
          setIsLoading(false);
          toast.error("Authentication Failed", {
            description: error.message || "Failed to sign message",
          });
        },
      }
    );
  };

  // Logs out the user and clears authentication state
  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthData(null);
    toast.info("Logged Out", {
      description: "You have been logged out",
    });
  };

  // Show prompt if no wallet is connected
  if (!account) {
    return (
      <div className="text-center text-muted-foreground">
        <p>Please connect your wallet first</p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      {!isAuthenticated ? ( // Show login button if not authenticated
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">
            Sign a message to authenticate with your Sui wallet
          </p>
          <Button onClick={handleLogin} disabled={isLoading} className="w-full">
            {isLoading ? "Signing..." : "Login with Sui"}
          </Button>
        </div>
      ) : (
        // Show authenticated user details and logout button
        <div className="space-y-4">
          <div>
            <p className="font-medium text-green-700">
              Authenticated via Sui SSO
            </p>
            <p className="text-sm text-muted-foreground">
              Welcome, {account.address.slice(0, 6)}...
              {account.address.slice(-4)}
            </p>
          </div>

          <div className="space-y-2">
            <div>
              <Label className="text-xs uppercase text-muted-foreground">
                Address
              </Label>
              <p className="font-mono break-all">{account.address}</p>
            </div>

            {authData && (
              <>
                <div>
                  <Label className="text-xs uppercase text-muted-foreground">
                    Signature
                  </Label>
                  <p className="font-mono break-all text-xs">
                    {authData.signature.slice(0, 50)}...
                  </p>
                </div>

                <div>
                  <Label className="text-xs uppercase text-muted-foreground">
                    Login Time
                  </Label>
                  <p className="text-xs">
                    {new Date(authData.timestamp).toLocaleString()}
                  </p>
                </div>
              </>
            )}
          </div>

          <Button variant="outline" onClick={handleLogout} className="w-full">
            Logout
          </Button>
        </div>
      )}
    </section>
  );
}
