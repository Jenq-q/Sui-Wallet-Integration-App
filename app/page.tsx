"use client";

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { ZkLoginButton } from "@/components/sui/zklogin-login-button";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Home page showing options to connect wallet or use zkLogin Google OAuth method
export default function Home() {
  const account = useCurrentAccount();
  const router = useRouter();

  // If wallet is connected, automatically redirect to Wallet page
  useEffect(() => {
    if (account) {
      router.push("/wallet");
    }
  }, [account, router]);

  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-800 via-white-700 via-white-600 via-white-300 via-white-100 to-slate-10">
      <div className="max-w-6xl w-full px-4 py-0 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-1 text-white">
          Sui Wallet Integration App
        </h1>
        <p className="text-lg md:text-xl font-semibold text-gray-800 italic">
          Full Stack Developer Internship Assignment
        </p>
      </div>

      <div className="max-w-6xl w-full px-4 py-8 flex justify-center gap-4">
        <div className="inline-block">
          <ConnectButton />
        </div>
        <div className="inline-block">
          <ZkLoginButton />
        </div>
      </div>
    </main>
  );
}
