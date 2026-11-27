"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

declare global {
  interface Window {
    ethereum?: any
  }
}

export function WalletConnect() {
  const [account, setAccount] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)

  useEffect(() => {
    if (!window.ethereum) return
    window.ethereum.request({ method: "eth_accounts" }).then((accounts: string[]) => {
      if (accounts && accounts.length > 0) setAccount(accounts[0])
    }).catch(() => {})

    const handleAccountsChanged = (accounts: string[]) => {
      setAccount(accounts && accounts.length > 0 ? accounts[0] : null)
    }
    window.ethereum.on?.("accountsChanged", handleAccountsChanged)
    return () => {
      window.ethereum?.removeListener?.("accountsChanged", handleAccountsChanged)
    }
  }, [])

  const connect = async () => {
    if (!window.ethereum) {
      alert("MetaMask not found. Please install the extension.")
      return
    }
    try {
      setIsConnecting(true)
      const accounts: string[] = await window.ethereum.request({ method: "eth_requestAccounts" })
      setAccount(accounts && accounts.length > 0 ? accounts[0] : null)
    } catch (e) {
      // silently ignore user rejection
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnect = () => {
    setAccount(null)
  }

  if (account) {
    const short = `${account.slice(0, 6)}...${account.slice(-4)}`
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground hidden md:inline">{short}</span>
        <Button variant="outline" className="border-primary/50 hover:bg-primary/10 bg-transparent" onClick={disconnect}>
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <Button onClick={connect} disabled={isConnecting} variant="outline" className="border-primary/50 hover:bg-primary/10 bg-transparent">
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </Button>
  )
}


