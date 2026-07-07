import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

const CA = "DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP";

const stats = [
  { label: "Token Name", value: "Franco Stanco", emoji: "🐶" },
  { label: "Symbol", value: "$FST", emoji: "💚" },
  { label: "Total Supply", value: "989,000,000", emoji: "💎" },
  { label: "Buy Tax", value: "0%", emoji: "✅" },
  { label: "Sell Tax", value: "0%", emoji: "✅" },
  { label: "Blockchain", value: "Solana", emoji: "⚡" },
  { label: "Platform", value: "SmartPocket", emoji: "📱" },
  { label: "Type", value: "Deflationary IP", emoji: "🔥" },
];

const allocations = [
  { label: "Discount Locked Forever", pct: 10, emoji: "🔒", color: "bg-primary" },
  { label: "Community Event", pct: 10, emoji: "🎉", color: "bg-accent" },
  { label: "Charity & Donations", pct: 5, emoji: "❤️", color: "bg-red-400" },
  { label: "Circulating Supply", pct: 75, emoji: "💹", color: "bg-emerald-700" },
];

export default function TokenomicsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="tokenomics" className="py-20 md:py-28 px-4 sm:px-6 bg-secondary/20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-bangers text-5xl md:text-6xl text-foreground">
            TOKEN<span className="text-primary glow-text">OMICS</span>
          </span>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="bg-card border border-border rounded-2xl p-5 text-center hover:border-primary/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.06 * i }}
            >
              <div className="text-2xl mb-2">{s.emoji}</div>
              <div className="font-bold text-foreground text-base mb-1">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Allocation */}
        <motion.div
          className="bg-card border border-border rounded-3xl p-6 md:p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="font-bangers text-2xl text-foreground mb-6">Allocation 📊</h3>
          <div className="space-y-4">
            {allocations.map((a) => (
              <div key={a.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    {a.emoji} {a.label}
                  </span>
                  <span className="font-bold text-foreground">{a.pct}%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${a.color} rounded-full`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${a.pct}%` } : {}}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CA */}
        <motion.div
          className="bg-card border border-primary/30 rounded-2xl p-5 flex items-center gap-3 flex-wrap"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-1 font-semibold uppercase tracking-wider">Contract Address 👇</p>
            <code className="text-xs sm:text-sm text-primary font-mono break-all">{CA}</code>
          </div>
          <button
            onClick={handleCopy}
            className="shrink-0 bg-primary/10 hover:bg-primary/20 text-primary p-3 rounded-xl transition-colors"
            aria-label="Copy contract address"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </motion.div>
      </div>
    </section>
  );
}