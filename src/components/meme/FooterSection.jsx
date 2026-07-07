const CA_SOLANA = "DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP";
const CA_BASE = "0xe73ca627a72a349f80748fbc7663a4be24c6d4b5";

export default function FooterSection() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-3">
            <img
              src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/a05d41201_Picsart_26-02-20_21-34-37-397.png"
              alt="Franco Stanco logo"
              className="w-12 h-12 rounded-full object-cover border border-primary/30"
            />
            <div className="text-left">
              <span className="font-bangers text-3xl text-primary glow-text block mb-0.5">FRANCO STANCO</span>
              <span className="text-sm text-muted-foreground">Leader of the Underdogs 🐶</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Phantom", url: "https://phantom.com/tokens/solana/DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP?referralId=aec7be0nku" },
              { label: "OKX", url: "https://web3.okx.com/ul/8Jmd4s3" },
              { label: "Dexscreener", url: "https://dexscreener.com/solana/4eptg3PNFLwPxovzmxkn9csL3ax6Jaswc3YrmsphnAN7" },
              { label: "Telegram", url: "https://t.me/+KqJv5NnO-cVlMmY0" },
              { label: "Twitter", url: "https://x.com/FrancoStancoFst" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors px-3 py-1"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* CA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          <div className="bg-secondary/40 rounded-2xl p-4 text-center">
            <p className="text-xs text-muted-foreground mb-1 font-semibold uppercase tracking-wider">Contract Address · Solana</p>
            <code className="text-xs text-primary font-mono break-all">{CA_SOLANA}</code>
          </div>
          <div className="bg-secondary/40 rounded-2xl p-4 text-center" style={{ border: "1px solid rgba(0,82,255,0.3)" }}>
            <p className="text-xs text-muted-foreground mb-1 font-semibold uppercase tracking-wider">Contract Address · Base</p>
            <code className="text-xs font-mono break-all" style={{ color: "#5b8eff" }}>{CA_BASE}</code>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground text-center leading-relaxed mb-6 max-w-2xl mx-auto">
          $FST is a meme coin with no intrinsic value or financial return expectation. This is not financial advice. Always do your own research (DYOR) before investing in any cryptocurrency.
        </p>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground border-t border-border pt-6">
          <span>© {new Date().getFullYear()} Franco Stanco $FST. All rights reserved.</span>
          <span className="flex items-center gap-1">Made with 💚 for the <span className="text-primary font-semibold">Franco Army</span></span>
        </div>
      </div>
    </footer>
  );
}