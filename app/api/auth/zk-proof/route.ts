import { NextRequest, NextResponse } from "next/server";

const PROVER_URL = "https://prover-dev.mystenlabs.com/v1";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      jwt,
      ephemeralPublicKey,
      maxEpoch,
      randomness,
      salt,
      keyClaimName,
    } = body;

    if (!jwt || !ephemeralPublicKey || !maxEpoch || !randomness || !salt) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Call Mysten Labs ZK Prover Service
    const proverResponse = await fetch(PROVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jwt,
        extendedEphemeralPublicKey: ephemeralPublicKey,
        maxEpoch: maxEpoch.toString(),
        jwtRandomness: randomness,
        salt: salt.toString(),
        keyClaimName: keyClaimName || "sub",
      }),
    });

    if (!proverResponse.ok) {
      const error = await proverResponse.text();
      console.error("Prover service error:", error);
      return NextResponse.json(
        { message: "Failed to generate ZK proof", details: error },
        { status: 500 }
      );
    }

    const zkProof = await proverResponse.json();

    return NextResponse.json(zkProof, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
