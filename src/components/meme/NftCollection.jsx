import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const nfts = [
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/66cbfe458_Picsart_26-01-11_16-50-18-5072.jpg", name: "The Executive" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/83639a3fc_Picsart_26-01-11_16-46-34-0622.jpg", name: "The Soldier" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/d39e3e3ca_Picsart_26-01-11_16-51-01-9462.jpg", name: "The Samurai" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/47f196e60_Picsart_26-01-11_15-56-20-0752.jpg", name: "The King" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/e0d1af106_Picsart_26-01-11_16-48-53-1302.jpg", name: "The Greek God" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/117e950e6_Picsart_26-01-11_16-01-30-363.jpg", name: "The Street Kid" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/f99c255a5_Picsart_26-01-11_16-35-17-782.jpg", name: "The Prisoner" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/351eb4b04_Picsart_26-01-11_15-47-51-972.jpg", name: "The Admiral" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/ae149f500_Picsart_26-01-11_16-35-59-645.jpg", name: "The Diver" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/ec679786a_Picsart_26-01-11_16-48-53-130.jpg", name: "The Roman" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/bf5e7cda4_Picsart_26-01-11_16-42-26-405.jpg", name: "The Builder" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/cff1e8c54_Picsart_26-01-11_16-02-45-042.jpg", name: "The Astronaut" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/c67735458_Picsart_26-01-11_15-45-00-954.jpg", name: "The Chef" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/ff82a2b57_Picsart_26-01-11_16-47-59-703.jpg", name: "The Gladiator" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/91c439ef6_Picsart_26-01-11_15-57-22-824.jpg", name: "The Santa" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/ba213d5c1_Picsart_26-01-11_16-51-01-946.jpg", name: "The Samurai II" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/7ad9ceea8_Picsart_26-01-11_16-49-31-447.jpg", name: "The Artist" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/4a04817ca_Picsart_26-01-11_16-47-21-570.jpg", name: "The Doctor" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/86d536ee1_Picsart_26-01-11_15-54-24-527.jpg", name: "The DJ" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/f574b88ab_Picsart_26-01-11_15-59-12-386.jpg", name: "The Racer" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/b03f052f8_Picsart_26-01-11_16-37-43-878.jpg", name: "The Surgeon" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/bae52922e_Picsart_26-01-11_16-07-46-568.jpg", name: "The Punk" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/562c6f576_Picsart_26-01-11_16-50-18-507.jpg", name: "The Boss" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/78e648abf_Picsart_26-01-11_16-46-34-062.jpg", name: "The Warrior" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/e813144e0_Picsart_26-01-11_15-46-48-563.jpg", name: "The Knight" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/e151b7714_Picsart_26-01-11_15-55-13-345.jpg", name: "The Celebrity" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/753e176dd_Picsart_26-01-11_16-00-40-431.jpg", name: "The Sheikh" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/77c2280c9_Picsart_26-01-11_15-45-52-753.jpg", name: "The Royal" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/427902c15_Picsart_26-01-11_15-56-20-075.jpg", name: "The Agent" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/8bba752c0_Picsart_26-01-11_16-04-37-355.jpg", name: "The Wizard" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/2498a9d9d_Picsart_26-01-11_16-05-28-373.jpg", name: "The Jester" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/080f97a98_Picsart_26-01-11_16-03-30-893.jpg", name: "The Ghost" },
  { img: "https://media.base44.com/images/public/69c8b25e226707a57490cce0/66afddbd6_Picsart_26-01-11_15-48-52-220.jpg", name: "The Underdog" },
];

// Duplicate for seamless loop
const doubled = [...nfts, ...nfts];

export default function NftCollection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="nft" className="py-20 md:py-28 px-4 sm:px-6 overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto mb-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-bangers text-5xl md:text-6xl text-foreground">
            FRANCO <span className="text-primary glow-text">NFT</span> COLLECTION 🎨
          </span>
          <motion.p
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Franco comes in epic characters — from King to Warrior, from Astronaut to DJ! 
            Each NFT is a unique piece of art permanently recorded on the Solana blockchain. 
            <span className="text-accent font-bold"> Exclusive collection for true believers.</span>
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-3 mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            {["🎭 33+ Unique Characters", "💎 Limited Edition", "🔗 Solana Blockchain", "🖼️ High Quality Art"].map((tag) => (
              <span key={tag} className="bg-primary/10 border border-primary/30 text-primary text-sm font-semibold px-4 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scrolling gallery row 1 - left to right */}
      <div
        className="relative mb-4 cursor-pointer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex gap-4" style={{
          display: "flex",
          animation: isPaused ? "none" : "scroll-left 50s linear infinite",
          width: "max-content",
        }}>
          {doubled.map((nft, i) => (
            <NftCard key={`row1-${i}`} nft={nft} />
          ))}
        </div>
      </div>

      {/* Scrolling gallery row 2 - right to left */}
      <div
        className="relative mb-10 cursor-pointer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div style={{
          display: "flex",
          animation: isPaused ? "none" : "scroll-right 55s linear infinite",
          width: "max-content",
        }}>
          {[...doubled].reverse().map((nft, i) => (
            <NftCard key={`row2-${i}`} nft={nft} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        className="text-center mt-10"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
      >
        <p className="text-muted-foreground mb-4 text-base">
          ✨ Launched exclusively on <span className="text-accent font-bold">Exchange.Art</span> — the trusted NFT marketplace on Solana
        </p>
        <a
          href="https://exchange.art/41jla6r5p7lqvym9em9qrugisrpifaxearzraggbdcnb/on-sale"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-accent text-accent-foreground font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition-transform shadow-lg"
          style={{ boxShadow: "0 0 30px rgba(251,191,36,0.4)" }}
        >
          <span>🖼️</span>
          View All NFTs on Exchange.Art
          <span>→</span>
        </a>
      </motion.div>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}

function NftCard({ nft }) {
  return (
    <a
      href="https://exchange.art/41jla6r5p7lqvym9em9qrugisrpifaxearzraggbdcnb/on-sale"
      target="_blank"
      rel="noopener noreferrer"
      className="shrink-0 group relative overflow-hidden rounded-2xl border border-border hover:border-primary/60 transition-all"
      style={{ width: "180px" }}
    >
      <img
        src={nft.img}
        alt={nft.name}
        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
      />

    </a>
  );
}