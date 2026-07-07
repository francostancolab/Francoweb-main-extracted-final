import { useEffect, useState } from "react";

const NUM_EXTRAS = 8;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

const EMOJIS = ["🔫", "🐶"];

function generateItem(id, emoji) {
  return {
    id,
    emoji,
    left: randomBetween(0, 100),
    duration: randomBetween(4, 9),
    delay: randomBetween(0, 8),
    size: randomBetween(16, 36),
    opacity: randomBetween(0.15, 0.45),
    rotate: randomBetween(-30, 30),
  };
}

export default function PawRain() {
  const [items] = useState(() =>
    Array.from({ length: NUM_EXTRAS }, (_, i) => generateItem(i, EMOJIS[i % 2]))
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <span
          key={item.id}
          style={{
            position: "absolute",
            left: `${item.left}%`,
            top: "-60px",
            fontSize: `${item.size}px`,
            opacity: item.opacity,
            transform: `rotate(${item.rotate}deg)`,
            animation: `pawFall ${item.duration}s ${item.delay}s linear infinite`,
          }}
        >
          {item.emoji}
        </span>
      ))}
      <style>{`
        @keyframes pawFall {
          0%   { transform: translateY(0px) rotate(${0}deg); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(110vh) rotate(20deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}