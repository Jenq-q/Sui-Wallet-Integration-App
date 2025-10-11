import { Ed25519Keypair } from "@mysten/sui/keypairs/ed25519";
import { SuiClient } from "@mysten/sui/client";
import { generateNonce, generateRandomness } from "@mysten/sui/zklogin";

export async function initiateZkLogin() {
  const ephemeralKeyPair = new Ed25519Keypair();
  const randomness = generateRandomness();

  const suiClient = new SuiClient({
    url: "https://fullnode.testnet.sui.io",
  });

  const { epoch } = await suiClient.getLatestSuiSystemState();
  const maxEpoch = Number(epoch) + 2;

  const nonce = generateNonce(
    ephemeralKeyPair.getPublicKey(),
    maxEpoch,
    randomness
  );

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error("Google Client ID not configured");
  }

  const redirectUri = `${
    typeof window !== "undefined" ? window.location.origin : ""
  }/auth/callback`;
  const oauthUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  oauthUrl.searchParams.append("client_id", clientId);
  oauthUrl.searchParams.append("response_type", "id_token");
  oauthUrl.searchParams.append("redirect_uri", redirectUri);
  oauthUrl.searchParams.append("scope", "openid email profile");
  oauthUrl.searchParams.append("nonce", nonce);
  oauthUrl.searchParams.append("response_mode", "fragment");

  sessionStorage.setItem(
    "zklogin_ephemeral",
    JSON.stringify({
      privateKey: ephemeralKeyPair.getSecretKey(),
      publicKey: ephemeralKeyPair.getPublicKey().toBase64(),
      randomness,
      maxEpoch,
      nonce,
    })
  );

  return oauthUrl.toString();
}
