import { NextRequest, NextResponse } from "next/server"
import { getPinataJwt, PINATA_PIN_ENDPOINT } from "@/lib/ipfs"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null
    if (!file) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 })
    }

    if (!process.env.PINATA_JWT) {
      console.error("[upload] PINATA_JWT missing. Ensure .env.local exists at project root and server restarted.")
    }
    const jwt = getPinataJwt()

    // Build multipart form for Pinata
    const pinataForm = new FormData()
    pinataForm.append("file", file, file.name)

    // Optional metadata: name
    const metadata = JSON.stringify({ name: file.name })
    pinataForm.append("pinataMetadata", metadata)

    const res = await fetch(PINATA_PIN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
      body: pinataForm,
    })

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      const message = (data && (data.error || data.message)) || `Pinata upload failed with ${res.status}`
      return NextResponse.json({ error: message }, { status: 500 })
    }

    const data = (await res.json()) as { IpfsHash: string }
    return NextResponse.json({ cid: data.IpfsHash, name: file.name, size: file.size })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}



