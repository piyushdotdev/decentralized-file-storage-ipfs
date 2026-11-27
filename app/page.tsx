"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, Shield, Zap, Hash, Network, Key, Github, FileText, Mail } from "lucide-react"
import { FileUpload } from "@/components/file-upload"
import Link from "next/link"
import { WalletConnect } from "@/components/wallet-connect"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2 animate-fade-in-up">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow-pulse">
                <Hash className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold gradient-text-animated">DecentStore</span>
            </div>
            <div className="hidden md:flex items-center space-x-8 animate-fade-in-up-delay-1">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors hover-lift">
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-muted-foreground hover:text-foreground transition-colors hover-lift"
              >
                How It Works
              </a>
              <Link
                href="/dashboard"
                className="text-muted-foreground hover:text-foreground transition-colors hover-lift"
              >
                Dashboard
              </Link>
              <WalletConnect />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-float mb-8 animate-scale-in">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl mx-auto flex items-center justify-center animate-blockchain-pulse">
                <Shield className="w-10 h-10 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 animate-fade-in-up">
              <span className="gradient-text-animated">Secure, Decentralized,</span>
              <br />
              <span className="text-foreground">and Fast File Storage</span>
              <br />
              <span className="text-muted-foreground text-2xl md:text-3xl lg:text-4xl">on Blockchain</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 text-pretty animate-fade-in-up-delay-1">
              Upload, store, and access your files without central servers. Experience true data ownership with our
              decentralized storage solution.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up-delay-2">
              <Button size="lg" className="bg-primary hover:bg-primary/90 neon-glow text-lg px-8 py-6 hover-lift" suppressHydrationWarning>
                <Upload className="w-5 h-5 mr-2" />
                Get Started
              </Button>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary/10 text-lg px-8 py-6 bg-transparent hover-glow"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 blockchain-grid opacity-30"></div>
      </section>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/3 to-secondary/3 rounded-full blur-3xl animate-rotate-slow"></div>
      </div>

      {/* Features Preview */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up">
              Why Choose <span className="gradient-text-animated">DecentStore</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up-delay-1">
              Built on cutting-edge blockchain technology for maximum security and reliability
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card p-8 hover:neon-glow transition-all duration-300 group hover-lift animate-slide-in-left">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors animate-bounce-subtle">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Decentralized Security</h3>
              <p className="text-muted-foreground">
                Your files are distributed across multiple nodes, ensuring no single point of failure and maximum
                security.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:neon-glow-blue transition-all duration-300 group hover-lift animate-fade-in-up-delay-1">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary/30 transition-colors animate-bounce-subtle delay-200">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Optimized protocols ensure rapid file uploads and downloads, rivaling traditional cloud storage.
              </p>
            </Card>

            <Card className="glass-card p-8 hover:neon-glow transition-all duration-300 group hover-lift animate-slide-in-right">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors animate-bounce-subtle delay-500">
                <Hash className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Immutable Hashes</h3>
              <p className="text-muted-foreground">
                Each file gets a unique cryptographic hash, ensuring data integrity and easy retrieval.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up">
              How <span className="gradient-text-animated">DecentStore</span> Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up-delay-1">
              Three simple steps to secure, decentralized file storage on the blockchain
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-1/2 left-1/3 w-1/3 h-0.5 bg-gradient-to-r from-primary/50 to-secondary/50 transform -translate-y-1/2 z-0 animate-network-connect"></div>
            <div className="hidden md:block absolute top-1/2 right-1/3 w-1/3 h-0.5 bg-gradient-to-r from-secondary/50 to-primary/50 transform -translate-y-1/2 z-0 animate-network-connect delay-1000"></div>

            {/* Step 1: Upload */}
            <Card className="glass-card p-8 hover:neon-glow transition-all duration-500 group hover:scale-105 relative z-10 hover-lift animate-fade-in-up">
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl mx-auto flex items-center justify-center group-hover:bg-primary/30 transition-all duration-300 group-hover:neon-glow animate-blockchain-pulse">
                    <Upload className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground animate-bounce-subtle">
                    1
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                  Upload Your File
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors">
                  Simply drag and drop or select your file. Our system encrypts and prepares it for decentralized
                  storage across the blockchain network.
                </p>
              </div>
            </Card>

            {/* Step 2: Distribute */}
            <Card className="glass-card p-8 hover:neon-glow-blue transition-all duration-500 group hover:scale-105 relative z-10 hover-lift animate-fade-in-up-delay-1">
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-secondary/20 rounded-2xl mx-auto flex items-center justify-center group-hover:bg-secondary/30 transition-all duration-300 group-hover:neon-glow-blue animate-blockchain-pulse delay-500">
                    <Network className="w-8 h-8 text-secondary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-sm font-bold text-secondary-foreground animate-bounce-subtle delay-200">
                    2
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-secondary transition-colors">
                  Distributed Storage
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors">
                  Your file is automatically distributed across multiple decentralized nodes, ensuring redundancy and
                  eliminating single points of failure.
                </p>
              </div>
            </Card>

            {/* Step 3: Access */}
            <Card className="glass-card p-8 hover:neon-glow transition-all duration-500 group hover:scale-105 relative z-10 hover-lift animate-fade-in-up-delay-2">
              <div className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl mx-auto flex items-center justify-center group-hover:bg-primary/30 transition-all duration-300 group-hover:neon-glow animate-blockchain-pulse delay-1000">
                    <Key className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground animate-bounce-subtle delay-500">
                    3
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                  Access Anytime
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors">
                  Use your unique cryptographic hash to retrieve your file from anywhere in the world. Your data is
                  always accessible and secure.
                </p>
              </div>
            </Card>
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center animate-fade-in-up-delay-3">
            <Card className="glass-card p-8 max-w-4xl mx-auto hover-lift">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center animate-glow-pulse">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold">Built on Blockchain Technology</h3>
              </div>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                DecentStore leverages the power of blockchain and IPFS protocols to provide truly decentralized,
                censorship-resistant file storage that you control completely.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 neon-glow hover-lift">
                  <Upload className="w-5 h-5 mr-2" />
                  Start Uploading
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary/10 bg-transparent hover-glow"
                >
                  Learn More
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* File Upload Section */}
      <section id="upload" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up">
              <span className="gradient-text-animated">Upload Your Files</span> to the Blockchain
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up-delay-1">
              Experience true decentralized storage. Your files are distributed across multiple nodes for maximum
              security and availability.
            </p>
          </div>

          <div className="animate-fade-in-up-delay-2">
            <FileUpload />
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="animate-fade-in-up">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow-pulse">
                  <Hash className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold gradient-text-animated">DecentStore</span>
              </div>
              <p className="text-muted-foreground mb-6">
                The future of decentralized file storage. Secure, fast, and completely under your control.
              </p>
              <p className="text-sm text-muted-foreground">Built as a Blockchain Mini Project</p>
            </div>

            <div className="animate-fade-in-up-delay-1">
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors hover-lift">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-foreground transition-colors hover-lift">
                    How It Works
                  </a>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-foreground transition-colors hover-lift">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <a href="#upload" className="hover:text-foreground transition-colors hover-lift">
                    Upload Files
                  </a>
                </li>
              </ul>
            </div>

            <div className="animate-fade-in-up-delay-2">
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors hover-lift">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors hover-lift">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors hover-lift">
                    Tutorials
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors hover-lift">
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div className="animate-fade-in-up-delay-3">
              <h3 className="text-lg font-semibold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-muted/20 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors hover-lift"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-muted/20 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors hover-lift"
                >
                  <FileText className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-muted/20 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors hover-lift"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border/50 text-center text-muted-foreground animate-fade-in-up">
            <p>&copy; 2024 DecentStore. Built with blockchain technology for a decentralized future.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
