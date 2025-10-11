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
- TypeScript
- Next.js App Router
- Frontend:

  - React 18
  - TypeScript
  - Tailwind CSS
  - shadcn/ui

- Blockchain:

  - @mysten/sui (Sui SDK)
  - @mysten/dapp-kit (wallet integration)
  - @mysten/sui/zklogin

- State Management & Data:

  - @tanstack/react-query (React Query)
  - React hooks (useState, useEffect, useRef)

- Authentication:

  - Google OAuth 2.0
  - Wallet signature signing
  - jwt-decode

- Notification
  
  -sonner 

- Development:

  - Node.js
  - npm

- Deployment:

  - Vercel

## Screenshots: 
<img width="1311" height="644" alt="image" src="https://github.com/user-attachments/assets/cc579b37-0608-46a4-9b00-851545ea924b" />
<img width="1287" height="651" alt="image" src="https://github.com/user-attachments/assets/2c239565-b3a3-4238-bf47-f7425cd187f1" />
<img width="1284" height="633" alt="image" src="https://github.com/user-attachments/assets/f1f5eb8f-ab76-4297-be65-aeaba4c8065f" />
<img width="914" height="537" alt="image" src="https://github.com/user-attachments/assets/8231e40a-c159-4946-bf52-ed54599a1188" />
<img width="1000" height="562" alt="image" src="https://github.com/user-attachments/assets/fd2872dd-4c2e-43d9-b2c4-679edebe1ae8" />
<img width="974" height="543" alt="image" src="https://github.com/user-attachments/assets/8176893e-c633-4224-9161-424e4dfbe7d3" />
<img width="1001" height="590" alt="image" src="https://github.com/user-attachments/assets/e8ebe431-b2c0-42fb-ab7e-eb978391b845" />
<img width="982" height="383" alt="image" src="https://github.com/user-attachments/assets/6a236f5f-da33-400e-9f86-3a30a65e28d6" />
<img width="1081" height="521" alt="image" src="https://github.com/user-attachments/assets/51726722-bde5-4f9e-87fb-2a64290c73d7" />
<img width="844" height="638" alt="image" src="https://github.com/user-attachments/assets/0c5f5798-e5dc-4d01-823a-ebd53afd5c56" />








