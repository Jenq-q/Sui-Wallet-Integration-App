"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { initiateZkLogin } from "@/lib/zklogin";

// Button component to initiate Google OAuth zkLogin flow and redirect to login URL
interface ZkLoginButtonProps {
  fullWidth?: boolean;
}

export function ZkLoginButton({ fullWidth = false }: ZkLoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  // On click, request login URL and redirect user
  const handleClick = async () => {
    try {
      setIsLoading(true);
      const url = await initiateZkLogin();
      window.location.href = url;
    } catch (error) {
      setIsLoading(false);
      toast.error(
        "zkLogin Failed: " +
          (error instanceof Error ? error.message : "Unknown error")
      );
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={isLoading}
      style={{ minHeight: 41 }}
    >
      {isLoading ? "Preparing zkLogin..." : "Login with Google"}
    </Button>
  );
}
