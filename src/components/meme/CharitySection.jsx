import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CharitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="charity" className="py-20 md:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-bangers text-5xl md:text-6xl text-foreground">
            FRANCO <span className="text-red-400">LOVES</span> STRAYS 🐾
          </span>
        </motion.div>

        {/* Hero image */}
        <motion.div
          className="mb-10 rounded-3xl overflow-hidden border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.05 }}
        >
          <img
            src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/ba9e13f77_generated_be109b81.png"
            alt="Franco with stray dog"
            className="w-full object-cover max-h-80"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Big stat */}
          <motion.div
            className="gradient-border"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="bg-card rounded-2xl p-10 text-center">
              <div className="text-6xl mb-4">🐕</div>
              <p className="font-bangers text-8xl text-primary glow-text mb-2">10%</p>
              <p className="text-lg font-bold text-foreground mb-3">Of Ecosystem Revenue</p>
              <p className="text-muted-foreground">
                NFT Sales, Digital Products & Animation Royalties allocated to rescue stray dogs
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <blockquote className="border-l-4 border-primary pl-5 italic text-xl text-foreground/80 font-medium">
              "A Labrador's heart is full of love. Franco's success is the success of his less fortunate friends."
            </blockquote>

            <div className="space-y-4">
              {[
                { emoji: "💚", text: "Permanently committed: 10% of ecosystem revenue to rescue stray dogs" },
                { emoji: "📋", text: "Every donation documented for full transparency and real-world impact" },
                { emoji: "🏠", text: "Because Franco cares — they gave everything and got betrayal in return" },
                { emoji: "🌍", text: "Building a better world, one rescued dog at a time" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 bg-card border border-border rounded-xl p-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 * i + 0.3 }}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <p className="text-muted-foreground">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}