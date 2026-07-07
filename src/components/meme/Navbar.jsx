import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about", hash: true },
  { label: "Tokenomics", href: "#tokenomics", hash: true },
  { label: "NFT", href: "#nft", hash: true },
  { label: "How to Buy", href: "#howtobuy", hash: true },
  { label: "Roadmap", href: "#roadmap", hash: true },
  { label: "Charity", href: "#charity", hash: true },
  { label: "⚗️ Franco Lab", href: "/franco-lab", hash: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleHashLink = (href) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://media.base44.com/images/public/69c8b25e226707a57490cce0/a05d41201_Picsart_26-02-20_21-34-37-397.png"
            alt="Franco Stanco logo"
            className="w-9 h-9 rounded-full object-cover border border-primary/30"
          />
          <span className="font-bangers text-xl text-primary glow-text">Franco Stanco</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) =>
            l.hash ? (
              <button
                key={l.label}
                onClick={() => handleHashLink(l.href)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </button>
            ) : (
              <Link
                key={l.label}
                to={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            )
          )}
        </div>

        {/* CTA */}
        <a
          href="https://phantom.com/tokens/solana/DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP?referralId=aec7be0nku"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold text-sm px-5 py-2.5 rounded-full hover:bg-primary/90 transition-all glow-green"
        >
          Buy $FST 🚀
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-card border-t border-border px-4 py-4 flex flex-col gap-3">
          {links.map((l) =>
            l.hash ? (
              <button
                key={l.label}
                onClick={() => handleHashLink(l.href)}
                className="text-base font-medium text-muted-foreground hover:text-primary py-2 transition-colors text-left"
              >
                {l.label}
              </button>
            ) : (
              <Link
                key={l.label}
                to={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-muted-foreground hover:text-primary py-2 transition-colors"
              >
                {l.label}
              </Link>
            )
          )}
          <a
            href="https://phantom.com/tokens/solana/DggLL6qnzTXArrugtB7x72KEa8tR2a9mdz7cjRdEGisP?referralId=aec7be0nku"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 bg-primary text-primary-foreground font-bold text-sm px-5 py-3 rounded-full text-center"
          >
            Buy $FST 🚀
          </a>
        </div>
      )}
    </nav>
  );
}