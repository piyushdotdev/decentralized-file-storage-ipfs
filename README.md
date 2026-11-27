# Decentralized Storage (Next.js + Pinata/IPFS)

A minimal decentralized file upload UI using Next.js App Router. Files are uploaded server-side to IPFS via Pinata (JWT) and listed in the dashboard from browser localStorage. Downloads use Pinata public gateway.

## Requirements
- Node.js 22
- npm
- Pinata account + JWT (Settings → API Keys)

## Setup (Windows)
1. Install dependencies
   - In the project directory, run `npm ci --legacy-peer-deps`. The archived drawer component declares React 18 as its latest supported peer version.

2. Configure environment
   - Copy `env.example` to `.env.local`
   - Set your Pinata JWT:
     ```
     PINATA_JWT=your_pinata_jwt
     ```

3. Run the dev server
   - `npm run dev`
   - Open `http://localhost:3000`

## Usage
- Home page → Upload section: select a file. On success, a CID is returned and saved to localStorage.
- Dashboard: shows your uploaded files and provides a Download link via Pinata gateway.

## Configuration
- Upload endpoint: `app/api/ipfs/upload/route.ts` (uses Pinata `pinFileToIPFS` with JWT)
- Gateway used for downloads: `https://gateway.pinata.cloud/ipfs/<CID>`

## Notes
- For a custom dedicated gateway, replace the link in `app/dashboard/page.tsx`.
- For persistence or multi-user support, add a database and auth.
- Connect Wallet can display an account from MetaMask or another injected Ethereum wallet. The upload route accepts requests without wallet authentication.
- Before public deployment, add access and upload limits to protect the Pinata account, and upgrade the archived Next.js 15.2.4 dependency. [Next.js security advisory](https://nextjs.org/blog/CVE-2025-66478).
