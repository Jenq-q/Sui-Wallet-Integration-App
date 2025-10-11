"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";
import { jwtToAddress } from "@mysten/sui/zklogin";

export default function AuthCallback() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(true);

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

        //Get ephemeral data from session storage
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

        //Verify nonce matches
        if (decodedJwt.nonce !== storedNonce) {
          throw new Error(
            `Nonce mismatch! Expected ${storedNonce}, got ${decodedJwt.nonce}`
          );
        }

        // Get or generate user salt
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

        //Derive zkLogin address from JWT + salt
        const zkLoginAddress = jwtToAddress(idToken, userSalt);

        //Call backend to get ZK proof i.e Zk Prover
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

        // Store authentication data
        sessionStorage.setItem("zklogin_address", zkLoginAddress);
        sessionStorage.setItem("zklogin_email", decodedJwt.email || "");
        sessionStorage.setItem("zklogin_name", decodedJwt.name || "");
        sessionStorage.setItem("zklogin_jwt", idToken);
        sessionStorage.setItem("zklogin_proof", JSON.stringify(zkProof));

        toast.success("zkLogin Successful!", {
          description: `Welcome, ${decodedJwt.name}!`,
        });

        // Redirect to zklogin
        setIsProcessing(false);
        router.push("/zklogin");
      } catch (error) {
        console.error("Auth callback error:", error);
        toast.error("Authentication Failed", {
          description: error instanceof Error ? error.message : "Unknown error",
        });
        setIsProcessing(false);
        setTimeout(() => {
          router.push("/zklogin");
        }, 2000);
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div>
      <div>
        <h1>Sui Wallet dApp</h1>
        <p>Full Stack Developer Internship Assignment</p>
      </div>
      <h1>Processing Login...</h1>
      <p>Generating zero-knowledge proof (this may take 3-5 seconds)</p>
    </div>
  );
}
