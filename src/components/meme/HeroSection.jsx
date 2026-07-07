import { motion } from "framer-motion";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const CA_SOLANA = "DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP";
const CA_BASE = "0xe73ca627a72a349f80748fbc7663a4be24c6d4b5";
const CA = CA_SOLANA;

const FRANCO_IMG = "https://media.base44.com/images/public/69c8b25e226707a57490cce0/8ec81839d_generated_image.png";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [copiedBase, setCopiedBase] = useState(false);
  const [activeNetwork, setActiveNetwork] = useState("solana");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CA_SOLANA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyBase = async () => {
    await navigator.clipboard.writeText(CA_BASE);
    setCopiedBase(true);
    setTimeout(() => setCopiedBase(false), 2000);
  };

  return (
    <section
      id="hero"
      className="min-h-screen pt-24 pb-16 flex items-center relative overflow-hidden">
      
      {/* Background glow blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}>
            
            {/* Network toggle */}
            <div className="flex items-center gap-2 mb-6">
              <button
                onClick={() => setActiveNetwork("solana")}
                className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full border transition-all ${activeNetwork === "solana" ? "bg-primary/20 border-primary/60 text-primary" : "bg-card border-border text-muted-foreground hover:border-primary/40"}`}
              >
                <svg viewBox="0 0 397.7 311.7" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs><linearGradient id="solGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#9945FF"/><stop offset="100%" stopColor="#14F195"/></linearGradient></defs>
                  <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z" fill="url(#solGrad)"/>
                  <path d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z" fill="url(#solGrad)"/>
                  <path d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" fill="url(#solGrad)"/>
                </svg>
                Solana
              </button>
              <button
                onClick={() => setActiveNetwork("base")}
                className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full border transition-all ${activeNetwork === "base" ? "bg-blue-500/20 border-blue-500/60 text-blue-400" : "bg-card border-border text-muted-foreground hover:border-blue-500/40"}`}
              >
                <svg viewBox="0 0 111 111" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="55.5" cy="55.5" r="55.5" fill="#0052FF"/>
                  <path d="M55.5 8C29.3 8 8 29.3 8 55.5S29.3 103 55.5 103c24.4 0 44.6-17.8 47.9-41.2H63.2c-2.9 5.7-8.9 9.7-15.7 9.7-9.8 0-17.7-8-17.7-17.7s7.9-17.7 17.7-17.7c6.8 0 12.8 3.9 15.7 9.7h40.2C100.1 25.8 79.9 8 55.5 8z" fill="white"/>
                </svg>
                Base
              </button>
            </div>

            <h1 className="font-bangers text-6xl sm:text-7xl md:text-8xl leading-none mb-4">
              <span className="text-foreground">FRANCO</span>
              <br />
              <span className="text-primary glow-text">STANCO</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-4 font-medium">
              Leader of the <span className="text-accent font-bold">UNDERDOGS</span> 🐕‍🦺
            </p>
            <p className="text-base text-muted-foreground mb-8 max-w-md">
              The first community-driven deflationary IP token on Solana. For real believers only. Something from nothing. Magic is coming! ✨
            </p>

            {/* CA box */}
            {activeNetwork === "solana" ? (
              <div className="bg-card border border-border rounded-xl p-4 mb-8 flex items-center gap-3 flex-wrap">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wider">Contract Address · Solana</p>
                  <code className="text-xs sm:text-sm text-primary font-mono break-all">{CA_SOLANA}</code>
                </div>
                <button
                  onClick={handleCopy}
                  className="ml-auto shrink-0 bg-primary/10 hover:bg-primary/20 text-primary p-2.5 rounded-lg transition-colors"
                  aria-label="Copy contract address">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ) : (
              <div className="bg-card border border-blue-500/30 rounded-xl p-4 mb-8 flex items-center gap-3 flex-wrap">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wider">Contract Address · Base</p>
                  <code className="text-xs sm:text-sm text-blue-400 font-mono break-all">{CA_BASE}</code>
                </div>
                <button
                  onClick={handleCopyBase}
                  className="ml-auto shrink-0 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 p-2.5 rounded-lg transition-colors"
                  aria-label="Copy Base contract address">
                  {copiedBase ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            )}

            {/* CTA Buttons */}
            {activeNetwork === "solana" ? (
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://phantom.com/tokens/solana/DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP?referralId=aec7be0nku"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground font-bold px-8 py-3.5 rounded-full text-base hover:scale-105 transition-transform glow-green">
                  Buy $FST 🚀
                </a>
                <a
                  href="https://dexscreener.com/solana/4eptg3PNFLwPxovzmxkn9csL3ax6Jaswc3YrmsphnAN7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-primary/40 text-primary font-bold px-8 py-3.5 rounded-full text-base hover:bg-primary/10 transition-colors">
                  Chart 📈
                </a>
              </div>
            ) : (
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://base.app/coin/base-mainnet/0xe73ca627a72a349f80748fbc7663a4be24c6d4b5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold px-8 py-3.5 rounded-full text-base hover:scale-105 transition-transform"
                  style={{ background: "#0052FF", color: "#ffffff" }}>
                  Buy $FST on Base 🚀
                </a>
                <a
                  href="https://basescan.org/token/0xe73ca627a72a349f80748fbc7663a4be24c6d4b5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-blue-500/40 text-blue-400 font-bold px-8 py-3.5 rounded-full text-base hover:bg-blue-500/10 transition-colors">
                  Basescan 🔍
                </a>
              </div>
            )}
          </motion.div>

          {/* Mascot image */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}>
            
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-110" />
              <img src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/a05d41201_Picsart_26-02-20_21-34-37-397.png"

              alt="Franco Stanco mascot" className="relative w-72 sm:w-80 md:w-96 float-anim drop-shadow-2xl" />

              
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}