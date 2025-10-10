"use client";

import { useState } from "react";
import { useCurrentAccount, useSignPersonalMessage } from "@mysten/dapp-kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function SuiSignIn() {
  const account = useCurrentAccount();
  const { mutate: signMessage } = useSignPersonalMessage();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authData, setAuthData] = useState<{
    address: string;
    timestamp: number;
    signature: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    if (!account) {
      toast.error("No Wallet Connected", {
        description: "Please connect your wallet first",
      });
      return;
    }

    setIsLoading(true);

    // Create a message to sign
    const timestamp = Date.now();
    const message = `Sign this message to authenticate with Sui.\n\nTimestamp: ${timestamp}\nAddress: ${account.address}`;

    signMessage(
      {
        message: new TextEncoder().encode(message),
      },
      {
        onSuccess: (result) => {
          // Store auth data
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

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthData(null);
    toast.info("Logged Out", {
      description: "You have been logged out",
    });
  };

  if (!account) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Step 3: Sui SSO Login</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Please connect your wallet first</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Step 3: Sui SSO Login</CardTitle>
      </CardHeader>
      <CardContent>
        {!isAuthenticated ? (
          <div>
            <p>Sign a message to authenticate with your Sui wallet</p>
            <Button onClick={handleLogin} disabled={isLoading}>
              {isLoading ? "Signing..." : "Login with Sui"}
            </Button>
          </div>
        ) : (
          <div>
            {/* Authenticated State */}
            <div>
              <p>Authenticated via Sui SSO</p>
              <p>
                Welcome, {account.address.slice(0, 6)}...
                {account.address.slice(-4)}
              </p>
            </div>

            {/* Profile Information */}
            <div>
              <div>
                <p>Address</p>
                <p>{account.address}</p>
              </div>

              {authData && (
                <>
                  <div>
                    <p>Signature</p>
                    <p>{authData.signature.slice(0, 50)}...</p>
                  </div>

                  <div>
                    <p>Login Time</p>
                    <p>{new Date(authData.timestamp).toLocaleString()}</p>
                  </div>
                </>
              )}
            </div>

            {/* Logout Button */}
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
