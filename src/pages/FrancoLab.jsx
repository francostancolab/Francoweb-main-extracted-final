import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navbar from "../components/meme/Navbar";
import FooterSection from "../components/meme/FooterSection";
import PawRain from "../components/meme/PawRain";

const tools = [
  {
    emoji: "📊",
    category: "Trader Tools",
    title: "FRANCO TRACKER",
    desc: "Real-time $FST price, market cap, volume, and chart — track all the important data in one place.",
    status: "live",
    url: "https://francotrackpulse.com",
  },
  {
    emoji: "🤖",
    category: "Community",
    title: "FRANCO BOT",
    desc: "Franco community bot for Telegram. Get $FST updates, market info, and community support.",
    status: "live",
  },
  {
    emoji: "🃏",
    category: "Game",
    title: "FRANCO CARD GAME",
    desc: "Collect Franco NFT cards and battle other players in the community arena.",
    status: "soon",
  },
  {
    emoji: "🎰",
    category: "Game",
    title: "FRANCO LOTRE",
    desc: "Join the daily Franco lottery with a chance to win big prizes. The more you hold, the more you win!",
    status: "soon",
  },
  {
    emoji: "💬",
    category: "Community",
    title: "FRANCO AI CHAT",
    desc: "Chat with Franco AI about $FST, Solana, crypto, or anything else. The one and only Franco chatbot!",
    status: "soon",
  },
  {
    emoji: "🔄",
    category: "Trader Tools",
    title: "FRANCO SWAP",
    desc: "Swap tokens fast and easy. Integrated with the best DEXs in the Solana ecosystem.",
    status: "soon",
  },
];

const statusMap = {
  live: { label: "🟢 Live", bg: "rgba(255,120,0,0.15)", color: "#ff7800", border: "1px solid rgba(255,120,0,0.4)" },
  soon: { label: "🟡 Coming Soon", bg: "rgba(255,200,0,0.1)", color: "#ffc800", border: "1px solid rgba(255,200,0,0.3)" },
  dev: { label: "🔵 In Development", bg: "rgba(100,100,255,0.1)", color: "#8888ff", border: "1px solid rgba(100,100,255,0.3)" },
};

const ORANGE = "#ff7800";
const BG = "#111111";
const CARD_BG = "#1a1a1a";
const CARD_BORDER = "rgba(255,120,0,0.25)";
const CARD_BORDER_HOVER = "#ff7800";

export default function FrancoLab() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const isGridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen overflow-x-hidden relative" style={{ background: BG, color: "#ffffff" }}>
      <PawRain />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 text-center" ref={heroRef}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.div className="mb-8 flex justify-center" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-2xl scale-125" style={{ background: "rgba(255,120,0,0.3)" }} />
              <img
                src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/cd2af4dcb_Picsart_26-06-03_19-45-09-509.png"
                alt="Franco Lab Logo"
                className="relative w-32 h-32 object-contain rounded-full p-2 backdrop-blur-sm"
                style={{ border: `3px solid ${ORANGE}`, background: "rgba(255,120,0,0.1)" }}
              />
            </div>
          </motion.div>

          <div
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
            style={{ background: "rgba(255,120,0,0.1)", border: `1px solid rgba(255,120,0,0.4)`, color: ORANGE }}
          >
            🧪 Built by the Franco Stanco Team
          </div>

          <h1 className="font-bangers text-6xl md:text-8xl leading-none mb-4" style={{ color: "#ffffff" }}>
            FRANCO{" "}
            <span style={{ color: ORANGE, textShadow: `0 0 20px ${ORANGE}80` }}>LAB</span>
            {" "}⚗️
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed" style={{ color: "#aaaaaa" }}>
            Simple tools and apps developed by the Franco Stanco team — for crypto traders, community members, and gamers.{" "}
            <span style={{ color: ORANGE }} className="font-semibold"> Built with love, for the Franco Army!</span>
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: "🛠️", label: "Trader Tools" },
              { icon: "🎮", label: "Games" },
              { icon: "🐶", label: "Community Apps" },
            ].map((tag) => (
              <span
                key={tag.label}
                className="text-sm font-medium px-4 py-2 rounded-full"
                style={{ background: "#222222", border: "1px solid #333333", color: "#888888" }}
              >
                {tag.icon} {tag.label}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Stats bar */}
      <section className="px-4 sm:px-6 pb-16">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4">
          {[
            { num: "2", label: "Apps Live", icon: "🟢" },
            { num: "4", label: "Coming Soon", icon: "🟡" },
            { num: "∞", label: "Ideas Brewing", icon: "💡" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              className="rounded-2xl p-4 text-center"
              style={{ background: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="font-bangers text-3xl" style={{ color: ORANGE }}>{s.num}</div>
              <div className="text-xs mt-1" style={{ color: "#666666" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="px-4 sm:px-6 pb-28" ref={gridRef}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-bangers text-4xl text-center mb-10"
            initial={{ opacity: 0 }}
            animate={isGridInView ? { opacity: 1 } : {}}
          >
            ALL{" "}
            <span style={{ color: ORANGE, textShadow: `0 0 20px ${ORANGE}80` }}>TOOLS</span>
            {" "}& APPS 🔧
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.title}
                className="relative rounded-2xl p-6 transition-all hover:-translate-y-1"
                style={{
                  background: CARD_BG,
                  border: `1px solid ${CARD_BORDER}`,
                  cursor: tool.url ? "pointer" : "default",
                }}
                onClick={() => tool.url && window.open(tool.url, "_blank")}
                initial={{ opacity: 0, y: 30 }}
                animate={isGridInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.07 * i }}
                whileHover={{ borderColor: ORANGE, boxShadow: `0 0 20px rgba(255,120,0,0.15)` }}
              >
                {/* Category badge */}
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(255,120,0,0.1)", color: ORANGE, border: `1px solid rgba(255,120,0,0.3)` }}
                >
                  {tool.category}
                </span>

                <div className="flex items-center justify-between mt-4 mb-3">
                  <div className="text-4xl">{tool.emoji}</div>
                  <img
                    src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/cd2af4dcb_Picsart_26-06-03_19-45-09-509.png"
                    alt="Franco Lab"
                    className="w-10 h-10 object-contain opacity-40"
                  />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#ffffff" }}>{tool.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#777777" }}>{tool.desc}</p>

                {/* Status */}
                <span
                  className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: statusMap[tool.status].bg, color: statusMap[tool.status].color, border: statusMap[tool.status].border }}
                >
                  {statusMap[tool.status].label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 sm:px-6 pb-20">
        <div
          className="max-w-3xl mx-auto rounded-3xl p-8 md:p-12 text-center"
          style={{ background: CARD_BG, border: `1px solid rgba(255,120,0,0.35)`, boxShadow: `0 0 40px rgba(255,120,0,0.1)` }}
        >
          <div className="text-5xl mb-4">💡</div>
          <h2 className="font-bangers text-4xl md:text-5xl mb-4" style={{ color: "#ffffff" }}>
            GOT AN{" "}
            <span style={{ color: ORANGE, textShadow: `0 0 20px ${ORANGE}80` }}>IDEA</span>?
          </h2>
          <p className="text-base mb-6 max-w-xl mx-auto" style={{ color: "#888888" }}>
            Have an idea for a tool or game you'd like to see in Franco Lab? Share it with the community! We're building this for and with all of you.
          </p>
          <a
            href="https://t.me/+KqJv5NnO-cVlMmY0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-base hover:scale-105 transition-transform"
            style={{ background: ORANGE, color: "#000000" }}
          >
            💬 Share Your Idea on Telegram
          </a>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}