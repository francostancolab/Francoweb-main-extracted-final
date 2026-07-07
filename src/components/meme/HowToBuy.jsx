import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Create a Phantom Wallet",
    desc: "Download the Phantom wallet app on your phone or browser extension. Create a new wallet and safely store your seed phrase.",
    emoji: "👛",
    link: "https://phantom.app",
    linkLabel: "Get Phantom",
  },
  {
    num: "02",
    title: "Buy SOL",
    desc: "Buy SOL directly in Phantom or transfer from any exchange like Binance, Coinbase, or OKX to your Phantom wallet address.",
    emoji: "💰",
  },
  {
    num: "03",
    title: "Swap to $FST",
    desc: "Tap the Swap button in Phantom, paste the $FST contract address, enter the amount and confirm the swap.",
    emoji: "🔄",
    link: "https://phantom.com/tokens/solana/DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP?referralId=aec7be0nku",
    linkLabel: "Buy on Phantom",
  },
  {
    num: "04",
    title: "HODL & Join Army 🎉",
    desc: "You're now part of the Franco Army! Join our community channels and hold strong — magic is coming!",
    emoji: "🐶",
    link: "https://t.me/+KqJv5NnO-cVlMmY0",
    linkLabel: "Join Telegram",
  },
];

const exchanges = [
  {
    name: "Phantom",
    img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/db1541f2a_20260228_203510.jpg",
    url: "https://phantom.com/tokens/solana/DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP?referralId=aec7be0nku",
    bg: "#ab9ff2",
  },
  {
    name: "Binance",
    img: "https://upload.wikimedia.org/wikipedia/commons/5/57/Binance_Logo.png",
    url: "https://app.binance.com/uni-qr/web3-token-details?utm_medium=share&tokenCA=DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP&binanceChainId=CT_501&chain=sol",
    bg: "#0B0E11",
  },
  {
    name: "OKX Web3",
    img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/fbad4955a_20260228_203458.jpg",
    url: "https://web3.okx.com/ul/8Jmd4s3",
    bg: "#7ed321",
  },
  {
    name: "PocketFi",
    img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/d24483fce_pocketfi.png",
    url: "https://t.me/pocketfi_bot/V2GOLDEN?startapp=LJPCTUaF8rQ932-eyJuZXR3b3JrIjoic29sYW5hIiwiYWRkcmVzcyI6IkRnZ0xMNnFuelRYQXJydWd0Qjd4NzJLRWE4dFIyYTltZHo3Y2pSZEVHaXNQIiwiY2hhaW4iOiI3OTI3MDM4MDkifQ",
    bg: "#1a6fcf",
  },
  {
    name: "GeckoTerminal",
    img: "https://www.geckoterminal.com/favicon.ico",
    url: "https://www.geckoterminal.com/solana/pools/4eptg3PNFLwPxovzmxkn9csL3ax6Jaswc3YrmsphnAN7",
    bg: "#0B0E11",
  },
  {
    name: "Dexscreener",
    img: "https://dexscreener.com/favicon.png",
    url: "https://dexscreener.com/solana/4eptg3PNFLwPxovzmxkn9csL3ax6Jaswc3YrmsphnAN7",
    bg: "#1a1a2e",
  },
];

function ExchangeLogo({ name, img, bg }) {
  const initials = name.replace(" Web3", "").slice(0, 3).toUpperCase();
  return (
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden"
      style={{ background: bg }}
    >
      <img
        src={img}
        alt={name}
        className="w-10 h-10 object-contain"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.parentNode.innerHTML = `<span style="color:white;font-weight:bold;font-size:12px">${initials}</span>`;
        }}
      />
    </div>
  );
}

export default function HowToBuy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="howtobuy" className="py-20 md:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-bangers text-5xl md:text-6xl text-foreground">
            HOW TO <span className="text-primary glow-text">BUY</span> 🛒
          </span>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="relative bg-card border border-border rounded-3xl p-6 hover:border-primary/50 transition-all hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div className="font-bangers text-4xl text-primary/20 absolute top-4 right-5">{step.num}</div>
              <div className="text-4xl mb-4">{step.emoji}</div>
              <h3 className="font-bold text-foreground text-lg mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{step.desc}</p>
              {step.link && (
                <a
                  href={step.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
                >
                  {step.linkLabel} →
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Exchange links */}
        <motion.div
          className="mt-12 bg-card border border-border rounded-3xl p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="font-bangers text-2xl mb-6 text-center">Available On 🏦</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {exchanges.map((ex) => (
              <a
                key={ex.name}
                href={ex.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 bg-secondary/50 hover:bg-primary/10 border border-border hover:border-primary/40 rounded-2xl p-5 transition-all group"
              >
                <ExchangeLogo name={ex.name} img={ex.img} bg={ex.bg} />
                <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors text-center">
                  {ex.name}
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}