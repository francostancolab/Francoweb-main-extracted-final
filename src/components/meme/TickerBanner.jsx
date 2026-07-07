const items = [
  "🐶 FRANCO STANCO",
  "💎 BUY AND HOLD",
  "🚀 TO THE MOON",
  "🔥 $FST ARMY",
  "✨ MAGIC IS COMING",
  "🏆 UNDERDOG SEASON",
  "💚 SOLANA BASED",
  "🎉 0% TAX",
  "🐕 FRANCO LOVES STRAYS",
  "⚡ DEFLATIONARY TOKEN",
];

export default function TickerBanner() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-primary overflow-hidden py-3 border-y border-primary/50">
      <div className="ticker-content">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 text-primary-foreground font-bold text-sm mx-8">
            {item}
            <span className="text-primary-foreground/40 mx-4">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}