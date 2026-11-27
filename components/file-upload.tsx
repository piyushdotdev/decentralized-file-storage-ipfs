"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Upload, Copy, Check, File, Hash } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  name: string
  size: number
  hash: string
  timestamp: Date
}

export function FileUpload() {
  const [isDragOver, setIsDragOver] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [copiedHash, setCopiedHash] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Generate a mock hash (in real implementation, this would come from IPFS/blockchain)
  const generateHash = (fileName: string) => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789"
    let hash = "Qm"
    for (let i = 0; i < 44; i++) {
      hash += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return hash
  }

  const uploadToIpfs = async (file: File) => {
    setIsUploading(true)
    setUploadProgress(10)
    setError(null)

    const form = new FormData()
    form.append("file", file)

    try {
      const res = await fetch("/api/ipfs/upload", { method: "POST", body: form })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || `Upload failed with status ${res.status}`)
      }
      const data = (await res.json()) as { cid: string; name: string; size: number }
      setUploadProgress(100)

      const uploadedFileData: UploadedFile = {
        name: data.name ?? file.name,
        size: data.size ?? file.size,
        hash: data.cid,
        timestamp: new Date(),
      }

      setUploadedFile(uploadedFileData)

      // persist to localStorage list
      try {
        const existingRaw = localStorage.getItem("files")
        const existing: UploadedFile[] = existingRaw ? JSON.parse(existingRaw) : []
        const updated = [
          ...existing,
          { name: uploadedFileData.name, size: uploadedFileData.size, hash: uploadedFileData.hash, timestamp: uploadedFileData.timestamp },
        ]
        localStorage.setItem("files", JSON.stringify(updated))
      } catch {}
    } catch (e) {
      console.error(e)
      const message = e instanceof Error ? e.message : "Upload failed"
      setError(message)
    } finally {
      setIsUploading(false)
    }
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      uploadToIpfs(files[0])
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      uploadToIpfs(files[0])
    }
  }

  const copyHash = async () => {
    if (uploadedFile) {
      await navigator.clipboard.writeText(uploadedFile.hash)
      setCopiedHash(true)
      setTimeout(() => setCopiedHash(false), 2000)
    }
  }

  const shareLink = async () => {
    if (!uploadedFile) return
    const link = `https://gateway.pinata.cloud/ipfs/${uploadedFile.hash}`
    try {
      await navigator.clipboard.writeText(link)
      setCopiedShare(true)
      setTimeout(() => setCopiedShare(false), 2000)
    } catch {
      // Fallback prompt
      window.prompt("Copy link:", link)
    } finally {
      try {
        window.open(link, "_blank", "noopener,noreferrer")
      } catch {}
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Upload Area */}
      <Card
        className={cn(
          "glass-card p-12 border-2 border-dashed transition-all duration-300 cursor-pointer hover-lift",
          isDragOver
            ? "border-primary neon-glow scale-105 animate-blockchain-pulse"
            : "border-border hover:border-primary/50",
          isUploading && "pointer-events-none",
        )}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        <div className="text-center">
          <div className="mb-6">
            <div
              className={cn(
                "w-20 h-20 mx-auto rounded-2xl flex items-center justify-center transition-all duration-300",
                isDragOver ? "bg-primary/30 neon-glow animate-bounce-subtle" : "bg-primary/10 animate-float",
              )}
            >
              <Upload className={cn("w-10 h-10 transition-colors", isDragOver ? "text-primary" : "text-primary/70")} />
            </div>
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            {isUploading ? "Uploading to Blockchain..." : "Drop your files here"}
          </h3>

          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            {isUploading
              ? "Your file is being distributed across decentralized nodes"
              : "Drag and drop your files or click to browse. Files will be stored securely on the blockchain."}
          </p>

          {!isUploading && (
            <div>
              <input type="file" id="file-upload" className="hidden" onChange={handleFileSelect} accept="*/*" />
              <label htmlFor="file-upload">
                <Button size="lg" className="bg-primary hover:bg-primary/90 neon-glow hover-lift" asChild>
                  <span>
                    <Upload className="w-5 h-5 mr-2" />
                    Choose Files
                  </span>
                </Button>
              </label>
            </div>
          )}

          {/* Upload Progress */}
          {isUploading && (
            <div className="mt-8 space-y-4 animate-fade-in-up">
              <Progress value={uploadProgress} className="h-3" />
              <p className="text-sm text-muted-foreground">{uploadProgress}% uploaded</p>
            </div>
          )}

          {error && (
            <div className="mt-4 text-sm text-red-500">{error}</div>
          )}
        </div>
      </Card>

      {/* Upload Success */}
      {uploadedFile && !isUploading && (
        <Card className="glass-card p-8 mt-8 border border-primary/30 hover-lift animate-scale-in">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 animate-glow-pulse">
              <File className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-semibold text-primary mb-2">Upload Successful!</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Your file has been stored on the decentralized network
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">File Name:</span>
                  <span className="font-medium">{uploadedFile.name}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">File Size:</span>
                  <span className="font-medium">{formatFileSize(uploadedFile.size)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Uploaded:</span>
                  <span className="font-medium">{uploadedFile.timestamp.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Hash className="w-4 h-4 text-primary animate-bounce-subtle" />
                  <span className="text-sm font-medium text-primary">File Hash (IPFS)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <code className="flex-1 text-xs bg-background/50 p-2 rounded border font-mono break-all">
                    {uploadedFile.hash}
                  </code>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={copyHash}
                    className="flex-shrink-0 border-primary/50 hover:bg-primary/10 hover-glow bg-transparent"
                  >
                    {copiedHash ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={shareLink}>
                    {copiedShare ? "Copied!" : "Share Link"}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Save this hash to retrieve your file anytime from any device
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
