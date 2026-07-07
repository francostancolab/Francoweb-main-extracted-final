import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const phases = [
  {
    num: "01",
    title: "Genesis",
    sub: "Character Birth",
    status: "done",
    emoji: "✅",
    items: [
      "Franco Stanco character creation + \"Green Jacket\" philosophy",
      "Vision & Mission: Restore public trust",
      "Full backstory (Lore) & character development",
    ],
  },
  {
    num: "02",
    title: "The Launch",
    sub: "Token Release",
    status: "active",
    emoji: "🚀",
    items: [
      "Official $FST launch on SmartPocket",
      "Transparent marketing + strong community building",
      "\"Franco's Friends\" community (anti-FUD) 🛡️",
    ],
  },
  {
    num: "03",
    title: "Art Revolution",
    sub: "Optical Illusion NFTs",
    status: "soon",
    emoji: "🎨",
    items: [
      "Launch massive Optical Illusion GIF NFT collections",
      "Viral eye-tricking art + high-value digital collectibles",
      "Monthly $FST token incentives for holders! 💎",
    ],
  },
  {
    num: "04",
    title: "Digital Utility",
    sub: "Product Expansion",
    status: "soon",
    emoji: "📦",
    items: [
      "Premium Sticker Packs, Live Wallpapers & Interactive E-Books",
      "Expand Franco's IP into non-crypto markets",
    ],
  },
];

const statusStyle = {
  done: "bg-primary/20 text-primary border-primary/40",
  active: "bg-accent/20 text-accent border-accent/40",
  soon: "bg-muted text-muted-foreground border-border",
};

const statusLabel = {
  done: "Completed ✅",
  active: "In Progress 🔥",
  soon: "Coming Soon ⏳",
};

export default function RoadmapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="roadmap" className="py-20 md:py-28 px-4 sm:px-6 bg-secondary/20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-bangers text-5xl md:text-6xl text-foreground">
            ROAD<span className="text-primary glow-text">MAP</span> 🗺️
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.num}
              className="bg-card border border-border rounded-3xl p-6 md:p-8 hover:border-primary/40 transition-all"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 * i }}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{phase.emoji}</span>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Phase {phase.num}</p>
                    <h3 className="font-bangers text-2xl text-foreground">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground">{phase.sub}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${statusStyle[phase.status]}`}>
                  {statusLabel[phase.status]}
                </span>
              </div>

              <ul className="space-y-2">
                {phase.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-0.5 shrink-0">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}