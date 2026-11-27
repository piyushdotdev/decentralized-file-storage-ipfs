/**
 * Returns the Pinata JWT from env.
 * Use only on the server.
 */
export function getPinataJwt() {
  const jwt = process.env.PINATA_JWT
  if (!jwt) {
    throw new Error("Missing PINATA_JWT env var")
  }
  return jwt
}

export const PINATA_PIN_ENDPOINT = "https://api.pinata.cloud/pinning/pinFileToIPFS"
export const PINATA_GATEWAY_BASE = "https://gateway.pinata.cloud/ipfs"
