import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const FRANCO2_IMG = "https://media.base44.com/images/public/69c8b25e226707a57490cce0/11f337bc2_generated_image.png";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          
          <span className="font-bangers text-5xl md:text-6xl text-foreground">WHO IS <span className="text-primary glow-text">FRANCO?</span></span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center">
            
            <img src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/0a62c8b48_grok_image_1773197159696.jpg"

            alt="Franco Stanco character" className="w-64 sm:w-80 rounded-3xl border-2 border-primary/30 glow-green" />

            
          </motion.div>

          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}>
            
            {[
            { emoji: "🐶", text: "Franco represents all Web3 believers who gave everything — hard work, full belief & unconditional support — but got betrayal, deception & disappointment in return." },
            { emoji: "💪", text: "He stands for every underrated underdog who starts from the bottom to build magic for true believers. Many missed airdrops after months of loyalty due to crazy criteria." },
            { emoji: "🔫", text: "His gun symbolizes pure courage & determination to protect his people & help those in need. Franco hates injustice & scams!" },
            { emoji: "🚀", text: "He will fight for his Army, bring real Magic & happiness, and entertain you a lot on the road to Glory!" }].
            map((item, i) =>
            <motion.div
              key={i}
              className="flex items-start gap-4 bg-card border border-border rounded-2xl p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}>
              
                <span className="text-2xl shrink-0">{item.emoji}</span>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>);

}