# Decentralized Storage (Next.js + Pinata/IPFS)

A minimal decentralized file upload UI using Next.js App Router. Files are uploaded server-side to IPFS via Pinata (JWT) and listed in the dashboard from browser localStorage. Downloads use Pinata public gateway.

## Requirements
- Node.js 18+
- pnpm or npm
- Pinata account + JWT (Settings → API Keys)

## Setup (Windows)
1. Install dependencies
   - pnpm: `npm i -g pnpm` (optional)
   - In project directory: `pnpm install` (or `npm install`)

2. Configure environment
   - Copy `env.example` to `.env.local`
   - Set your Pinata JWT:
     ```
     PINATA_JWT=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...   # example
     ```

3. Run the dev server
   - `pnpm dev` (or `npm run dev`)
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
- The Connect Wallet buttons are placeholders.
