"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Hash, Search, Download, Copy, Check, File, Calendar, HardDrive, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { WalletConnect } from "@/components/wallet-connect"

interface StoredFile {
  id: string
  name: string
  size: number
  hash: string
  timestamp: Date
  type: string
}

// Mock data for demonstration
const mockFiles: StoredFile[] = [
  {
    id: "1",
    name: "project-proposal.pdf",
    size: 2048576,
    hash: "QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG",
    timestamp: new Date("2024-01-15T10:30:00"),
    type: "application/pdf",
  },
  {
    id: "2",
    name: "blockchain-whitepaper.docx",
    size: 1536000,
    hash: "QmPZ9gcCEpqKTo6aq61g2nXGUhM4iCL3ewB6LDXZCtioEB",
    timestamp: new Date("2024-01-14T15:45:00"),
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
  {
    id: "3",
    name: "demo-video.mp4",
    size: 15728640,
    hash: "QmRAQB6YaCyidP37UdDnjFY5vQuiBrcqdyoW1CuDgwxkD4",
    timestamp: new Date("2024-01-13T09:15:00"),
    type: "video/mp4",
  },
  {
    id: "4",
    name: "smart-contract.sol",
    size: 8192,
    hash: "QmYHNYAaYK5hm3ZhZFx5W8MpSWzMRKaAYRVwnMVXAiHvVs",
    timestamp: new Date("2024-01-12T14:20:00"),
    type: "text/plain",
  },
  {
    id: "5",
    name: "app-mockups.figma",
    size: 4194304,
    hash: "QmNLei78zWmzUdbeRB3CiUfAizWUrbeeZh5K1rhAQKCh51",
    timestamp: new Date("2024-01-11T11:00:00"),
    type: "application/octet-stream",
  },
]

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [copiedHash, setCopiedHash] = useState<string | null>(null)
  const [files, setFiles] = useState<StoredFile[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem("files")
      if (raw) {
        const parsed = JSON.parse(raw) as Array<{
          name: string
          size: number
          hash: string
          timestamp: string | Date
        }>

        const mapped: StoredFile[] = parsed.map((f, idx) => ({
          id: String(idx + 1),
          name: f.name,
          size: f.size,
          hash: f.hash,
          timestamp: new Date(f.timestamp),
          type: "application/octet-stream",
        }))
        setFiles(mapped)
      } else {
        setFiles([])
      }
    } catch {
      setFiles([])
    }
  }, [])

  const filteredFiles = files.filter(
    (file) =>
      file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      file.hash.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const formatDate = (value: Date) => {
    const date = new Date(value)
    const pad = (n: number) => String(n).padStart(2, "0")
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  }

  const copyHash = async (hash: string) => {
    await navigator.clipboard.writeText(hash)
    setCopiedHash(hash)
    setTimeout(() => setCopiedHash(null), 2000)
  }

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return "📄"
    if (type.includes("video")) return "🎥"
    if (type.includes("image")) return "🖼️"
    if (type.includes("document") || type.includes("word")) return "📝"
    return "📁"
  }

  const totalFiles = files.length
  const totalSize = files.reduce((acc, file) => acc + file.size, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-border"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Hash className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold gradient-text">DecentStore</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <WalletConnect />
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Your <span className="gradient-text">Decentralized</span> Files
            </h1>
            <p className="text-xl text-muted-foreground">
              Manage and access your blockchain-stored files from anywhere
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="glass-card p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <File className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{totalFiles}</p>
                  <p className="text-muted-foreground">Total Files</p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <HardDrive className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{formatFileSize(totalSize)}</p>
                  <p className="text-muted-foreground">Storage Used</p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Hash className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-muted-foreground">Decentralized</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Search Bar */}
          <Card className="glass-card p-6 mb-8">
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search files by name or hash..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-0 focus-visible:ring-1 focus-visible:ring-primary text-lg"
              />
              <Button className="bg-primary hover:bg-primary/90 neon-glow">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </Card>

          {/* Files List */}
          <div className="space-y-4">
            {filteredFiles.length === 0 ? (
              <Card className="glass-card p-12 text-center">
                <div className="w-16 h-16 bg-muted/20 rounded-2xl mx-auto flex items-center justify-center mb-4">
                  <File className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No files found</h3>
                <p className="text-muted-foreground">
                  {searchQuery ? "Try adjusting your search terms" : "Upload your first file to get started"}
                </p>
              </Card>
            ) : (
              filteredFiles.map((file) => (
                <Card key={file.id} className="glass-card p-6 hover:neon-glow transition-all duration-300 group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1 min-w-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">
                        {getFileIcon(file.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold truncate group-hover:text-primary transition-colors">
                          {file.name}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center space-x-1">
                            <HardDrive className="w-4 h-4" />
                            <span>{formatFileSize(file.size)}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(file.timestamp)}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="hidden md:block">
                        <div className="flex items-center space-x-2 text-sm">
                          <Hash className="w-4 h-4 text-primary" />
                          <code className="bg-background/50 px-2 py-1 rounded text-xs font-mono">
                            {file.hash.substring(0, 12)}...
                          </code>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyHash(file.hash)}
                            className="h-8 w-8 p-0 hover:bg-primary/10"
                          >
                            {copiedHash === file.hash ? (
                              <Check className="w-4 h-4 text-primary" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <Button size="sm" className="bg-primary hover:bg-primary/90 neon-glow" asChild>
                        <a
                          href={`https://gateway.pinata.cloud/ipfs/${file.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </a>
                      </Button>
                    </div>
                  </div>

                  {/* Mobile Hash Display */}
                  <div className="md:hidden mt-4 pt-4 border-t border-border/50">
                    <div className="flex items-center space-x-2 text-sm">
                      <Hash className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">Hash:</span>
                      <code className="flex-1 bg-background/50 px-2 py-1 rounded text-xs font-mono break-all">
                        {file.hash}
                      </code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyHash(file.hash)}
                        className="h-8 w-8 p-0 hover:bg-primary/10 flex-shrink-0"
                      >
                        {copiedHash === file.hash ? (
                          <Check className="w-4 h-4 text-primary" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Upload More Files CTA */}
          <div className="mt-12 text-center">
            <Card className="glass-card p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold mb-4">Need to upload more files?</h3>
              <p className="text-muted-foreground mb-6">
                Continue building your decentralized file library with secure blockchain storage
              </p>
              <Link href="/#upload">
                <Button size="lg" className="bg-primary hover:bg-primary/90 neon-glow">
                  <File className="w-5 h-5 mr-2" />
                  Upload Files
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </div>
  )
}
