"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";
import { jwtToAddress } from "@mysten/sui/zklogin";

// This page handles authentication callback from Google OAuth for zkLogin
export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get JWT from URL hash (fragment)
        const hash = window.location.hash;
        const hashParams = new URLSearchParams(hash.substring(1));
        const idToken = hashParams.get("id_token");

        if (!idToken) {
          throw new Error(
            "No id_token in URL. Check Google OAuth configuration and ensure response_mode=fragment is set."
          );
        }

        //Decode JWT
        const decodedJwt = jwtDecode<{
          sub: string;
          email: string;
          name: string;
          aud: string;
          nonce: string;
        }>(idToken);

        // Retrieve ephemeral key data from session storage for proof generation
        const ephemeralData = sessionStorage.getItem("zklogin_ephemeral");
        if (!ephemeralData) {
          throw new Error(
            "Ephemeral key not found in session. Try logging in again."
          );
        }

        const {
          nonce: storedNonce,
          maxEpoch,
          randomness,
          publicKey,
        } = JSON.parse(ephemeralData);

        // Verify nonce from JWT matches stored one to prevent replay attacks
        if (decodedJwt.nonce !== storedNonce) {
          throw new Error(
            `Nonce mismatch! Expected ${storedNonce}, got ${decodedJwt.nonce}`
          );
        }

        // Get or generate user-specific salt for zkLogin address derivation
        let userSalt = sessionStorage.getItem("zklogin_salt");
        if (!userSalt) {
          // Generate random salt (16 bytes as string)
          userSalt = BigInt(
            Math.floor(Math.random() * Number.MAX_SAFE_INTEGER)
          ).toString();
          sessionStorage.setItem("zklogin_salt", userSalt);
        } else {
          console.log("Using existing salt");
        }

        // Derive zkLogin address using JWT and salt
        const zkLoginAddress = jwtToAddress(idToken, userSalt);

        // Request zero-knowledge proof from backend prover service
        const zkProofResponse = await fetch("/api/auth/zk-proof", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jwt: idToken,
            ephemeralPublicKey: publicKey,
            maxEpoch,
            randomness,
            salt: userSalt,
            keyClaimName: "sub",
          }),
        });

        if (!zkProofResponse.ok) {
          const error = await zkProofResponse.json();
          throw new Error(
            `ZK Proof generation failed: ${error.message || "Unknown error"}`
          );
        }

        const zkProof = await zkProofResponse.json();

        // Store authentication data in session for later use
        sessionStorage.setItem("zklogin_address", zkLoginAddress);
        sessionStorage.setItem("zklogin_email", decodedJwt.email || "");
        sessionStorage.setItem("zklogin_name", decodedJwt.name || "");
        sessionStorage.setItem("zklogin_jwt", idToken);
        sessionStorage.setItem("zklogin_proof", JSON.stringify(zkProof));

        toast.success("zkLogin Successful!", {
          description: `Welcome, ${decodedJwt.name}!`,
        });

        // Redirect to authenticated zkLogin page
        router.push("/zklogin");

        // Redirect to zkLogin page after showing error
      } catch (error) {
        console.error("Auth callback error:", error);
        toast.error("Authentication Failed", {
          description: error instanceof Error ? error.message : "Unknown error",
        });

        setTimeout(() => {
          router.push("/zklogin");
        }, 2000);
      }
    };

    handleCallback();
  }, [router]);

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-slate-800 via-white-700 via-white-600 via-white-300 via-white-100 to-slate-10">
      <style jsx>{`
        @keyframes bounce-dots {
          0%,
          80%,
          100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          40% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }
        .dot-1 {
          animation: bounce-dots 1.4s infinite;
        }
        .dot-2 {
          animation: bounce-dots 1.4s infinite 0.2s;
        }
        .dot-3 {
          animation: bounce-dots 1.4s infinite 0.4s;
        }
      `}</style>
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="flex justify-center gap-2 mb-4">
            <div className="w-4 h-4 bg-white rounded-full dot-1"></div>
            <div className="w-4 h-4 bg-white rounded-full dot-2"></div>
            <div className="w-4 h-4 bg-white rounded-full dot-3"></div>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">
            Processing Login...
          </h1>
          <p className="text-lg md:text-xl font-semibold text-gray-800">
            Generating zero-knowledge proof (this may take 3-5 seconds)
          </p>
        </div>
      </div>
    </main>
  );
}
