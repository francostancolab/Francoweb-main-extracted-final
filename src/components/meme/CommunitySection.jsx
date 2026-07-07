import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    name: "Telegram",
    desc: "Join the main community",
    url: "https://t.me/+KqJv5NnO-cVlMmY0",
    color: "hover:border-blue-400/50 hover:bg-blue-400/5",
    bg: "#229ED9",
    logo: (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="white">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-2.04 9.61c-.148.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.26 14.4l-2.95-.924c-.641-.204-.654-.641.136-.948l11.527-4.443c.537-.194 1.006.131.589.163z"/>
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    desc: "Follow for updates",
    url: "https://x.com/FrancoStancoFst",
    color: "hover:border-slate-400/50 hover:bg-slate-400/5",
    bg: "#000000",
    logo: (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="white">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.856L1.542 2.25h6.944l4.257 5.629 5.501-5.629zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    desc: "Watch Franco's videos",
    url: "https://youtube.com/@francostanco-fst?si=M5H3Hlw1XHpmJ2RX",
    color: "hover:border-red-400/50 hover:bg-red-400/5",
    bg: "#FF0000",
    logo: (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="white">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    name: "TikTok",
    desc: "Short-form content",
    url: "https://tiktok.com/@franco.stanco.fst?_r=1&_t=ZS-94H759ofoSC",
    color: "hover:border-pink-400/50 hover:bg-pink-400/5",
    bg: "#010101",
    logo: (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="white">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.67a8.18 8.18 0 0 0 4.78 1.53V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
      </svg>
    ),
  },
  {
    name: "Discord",
    desc: "Deep community chat",
    url: "https://discord.gg/dYEaDmNY2",
    color: "hover:border-indigo-400/50 hover:bg-indigo-400/5",
    bg: "#5865F2",
    logo: (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="white">
        <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"/>
      </svg>
    ),
  },
];

export default function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="community" className="py-20 md:py-28 px-4 sm:px-6 bg-secondary/20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-bangers text-5xl md:text-6xl text-foreground">
            JOIN THE <span className="text-primary glow-text">ARMY</span> 🐕‍🦺
          </span>
        </motion.div>

        <motion.p
          className="text-center text-muted-foreground text-lg mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Don't just buy a token — be a part of history. Let's prove that kindness & humor can overcome greed! ✨
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {socials.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`bg-card border border-border rounded-3xl p-6 flex flex-col items-center gap-3 transition-all hover:-translate-y-1 ${s.color}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * i }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: s.bg }}>
                {s.logo}
              </div>
              <span className="font-bold text-foreground">{s.name}</span>
              <span className="text-xs text-muted-foreground text-center">{s.desc}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}