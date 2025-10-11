# Sui Wallet Integration App
Vercel Link : [https://sui-wallet-integration-app.vercel.app](https://sui-wallet-integration-app.vercel.app)

A web app that lets you connect your Sui wallet, send transactions, and login with Google - all without managing seed phrases.

## What Can You Do?

- **Connect Your Wallet**: Link up to Sui Wallet, Ethos, or Suiet
- **See Your Balance**: Check how much SUI you have in real-time
- **Send SUI**: Transfer money to other addresses
- **Login with Signature**: Sign a message to authenticate
- **Login with Google**: Use zkLogin for passwordless Web3 access

## What You'll Need

- Node.js 18+
- A Sui wallet extension
- A Google account (optional, for zkLogin)

## How to Run It

1. Clone and install:
```bash
git clone https://github.com/your-username/sui-wallet-dapp.git
cd sui-wallet-dapp
npm install
```
2. Create .env.local in your root directory:

- NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id_here
Get a Client ID from Google Cloud Console if you want zkLogin.

3. Start the dev server:

```bash 
npm run dev
```
4. Open http://localhost:3000

## How It Works

- Home Page: Choose how you want to login - wallet or Google
- Wallet Mode: See your balance, send transactions, sign messages
- Google Mode: Login with Google, see your profile and zkLogin address
- Testing
  -Get free testnet SUI: [faucet.suiscan.xyz/  ](https://faucet.sui.io)

## Tech Stack

- Next.js  
- Frontend:

  - React 18
  - TypeScript
  - Tailwind CSS
  - shadcn/ui

- Blockchain:

  - @mysten/sui (Sui SDK)
  - @mysten/dapp-kit (wallet integration)

- State Management & Data:

  - @tanstack/react-query (React Query)
  - React hooks (useState, useEffect, useRef)

- Authentication:

  - Google OAuth 2.0
  - Wallet signature signing

- Development:

  - Node.js
  - npm

- Deployment:

  - Vercel

