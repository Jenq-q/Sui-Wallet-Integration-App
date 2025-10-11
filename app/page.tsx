"use client";

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { ZkLoginButton } from "@/components/sui/zklogin-login-button";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const account = useCurrentAccount();
  const router = useRouter();

  useEffect(() => {
    if (account) {
      router.push("/wallet");
    }
  }, [account, router]);

  return (
    <main>
      <div>
        <h1>Sui Wallet dApp</h1>
        <p>Full Stack Developer Internship Assignment</p>

        <div>
          <ConnectButton />
          <ZkLoginButton />
        </div>
      </div>
    </main>
  );
}
