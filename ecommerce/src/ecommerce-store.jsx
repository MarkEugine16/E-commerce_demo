import { useState, useEffect, useRef, useCallback, useMemo } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0a0906;
      --bg-2: #111009;
      --bg-card: #16140f;
      --bg-hover: #1e1b14;
      --border: rgba(212,180,120,0.15);
      --border-strong: rgba(212,180,120,0.35);
      --gold: #c9a84c;
      --gold-light: #e2c97e;
      --gold-dim: rgba(201,168,76,0.12);
      --cream: #f5f0e8;
      --cream-dim: rgba(245,240,232,0.6);
      --cream-muted: rgba(245,240,232,0.35);
      --red: #c0392b;
      --green: #27ae60;
      --radius: 4px;
      --radius-lg: 8px;
      --shadow: 0 8px 32px rgba(0,0,0,0.6);
      --shadow-gold: 0 0 24px rgba(201,168,76,0.15);
      --font-display: 'Cormorant Garamond', Georgia, serif;
      --font-body: 'DM Sans', system-ui, sans-serif;
      --transition: 0.22s cubic-bezier(0.4,0,0.2,1);
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--cream);
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 99px; }

    /* Focus visible */
    :focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: 3px;
      border-radius: var(--radius);
    }

    /* Buttons base */
    button { cursor: pointer; font-family: var(--font-body); border: none; background: none; }

    /* Input base */
    input, textarea, select {
      font-family: var(--font-body);
      color: var(--cream);
      background: transparent;
    }

    /* Animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes slideInRight {
      from { transform: translateX(100%); }
      to   { transform: translateX(0); }
    }
    @keyframes slideInLeft {
      from { transform: translateX(-100%); }
      to   { transform: translateX(0); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.94); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position:  200% 0; }
    }
    @keyframes pulse {
      0%,100% { transform: scale(1); }
      50%      { transform: scale(1.05); }
    }
    @keyframes cartBounce {
      0%,100% { transform: scale(1); }
      40%      { transform: scale(1.3); }
      70%      { transform: scale(0.9); }
    }
    @keyframes toastIn {
      from { opacity: 0; transform: translateY(16px) scale(0.95); }
      to   { opacity: 1; transform: translateY(0)  scale(1); }
    }
    @keyframes heroReveal {
      from { opacity: 0; transform: translateY(40px) skewY(1deg); }
      to   { opacity: 1; transform: translateY(0)   skewY(0deg); }
    }

    .fade-up  { animation: fadeUp 0.5s ease both; }
    .fade-in  { animation: fadeIn 0.4s ease both; }
    .scale-in { animation: scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both; }

    /* Skeleton loader */
    .skeleton {
      background: linear-gradient(90deg, var(--bg-card) 25%, var(--bg-hover) 50%, var(--bg-card) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.4s infinite;
      border-radius: var(--radius);
    }

    /* Grain overlay */
    .grain::after {
      content:'';
      position: fixed;
      inset: 0;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      z-index: 9999;
      opacity: 0.4;
    }

    /* Responsive helpers */
    @media (max-width: 767px) { .hide-mobile { display: none !important; } }
    @media (min-width: 768px) { .hide-tablet-up { display: none !important; } }
  `}</style>
);

/* ─── SAMPLE DATA ────────────────────────────────────────────────────────── */
const CATEGORIES = ["All", "Audio", "Wearables", "Displays", "Accessories"];

const PRODUCTS = [
  { id: 1, name: "Obsidian Pro Headphones", category: "Audio", price: 349, originalPrice: 429, rating: 4.8, reviews: 1284, badge: "Bestseller", description: "Studio-grade sound meets architectural elegance. 40mm beryllium drivers deliver an expansive soundstage with 30-hour battery life.", image: "🎧", gradient: "linear-gradient(135deg,#1a1208,#2d1f0a)", tags: ["Noise Cancelling", "Hi-Res Audio", "Wireless"] },
  { id: 2, name: "Luminae Smart Watch", category: "Wearables", price: 499, originalPrice: 599, rating: 4.7, reviews: 892, badge: "New", description: "Titanium case with sapphire crystal glass. Health monitoring, GPS, and 7-day battery in a watch that looks like fine jewelry.", image: "⌚", gradient: "linear-gradient(135deg,#0d0d1a,#1a1030)", tags: ["Health Tracking", "GPS", "Water Resistant"] },
  { id: 3, name: "Void OLED Monitor 32\"", category: "Displays", price: 1199, originalPrice: null, rating: 4.9, reviews: 456, badge: "Pro Pick", description: "32-inch OLED with true blacks, 240Hz refresh rate, and 0.01ms response time. The only screen you'll ever need.", image: "🖥️", gradient: "linear-gradient(135deg,#050d0d,#0d2020)", tags: ["240Hz", "4K OLED", "USB-C Hub"] },
  { id: 4, name: "Aero True Wireless", category: "Audio", price: 229, originalPrice: 279, rating: 4.6, reviews: 2103, badge: "Popular", description: "Featherlight earbuds at just 4g each. Adaptive ANC, spatial audio, and 28-hour total playback with the charging case.", image: "🎵", gradient: "linear-gradient(135deg,#0a0a0a,#1a0a1a)", tags: ["ANC", "Spatial Audio", "IPX4"] },
  { id: 5, name: "Carbon Slim Wallet", category: "Accessories", price: 89, originalPrice: null, rating: 4.5, reviews: 3421, badge: null, description: "Aerospace-grade carbon fiber. Holds 8 cards and folds to 6mm thin. RFID blocking with a magnetic money clip.", image: "💳", gradient: "linear-gradient(135deg,#0d0d0d,#1a1a0a)", tags: ["RFID Block", "Carbon Fiber", "Minimalist"] },
  { id: 6, name: "Nimbus Fitness Band", category: "Wearables", price: 179, originalPrice: 219, rating: 4.4, reviews: 678, badge: "Sale", description: "Ultra-thin fitness tracker with stress monitoring, sleep analysis, and a 14-day battery. Refined for those who want more.", image: "🏃", gradient: "linear-gradient(135deg,#0a1a0a,#0d200d)", tags: ["14-Day Battery", "Sleep Track", "Stress Monitor"] },
  { id: 7, name: "Prism Desk Speaker", category: "Audio", price: 399, originalPrice: 479, rating: 4.8, reviews: 312, badge: "Editor's Choice", description: "Geometric speaker with 360° sound and room correction AI. Streams hi-res audio from any source wirelessly.", image: "🔊", gradient: "linear-gradient(135deg,#100a1a,#1a0d2a)", tags: ["360° Sound", "Room Correction", "Hi-Res"] },
  { id: 8, name: "Apex Mechanical Keyboard", category: "Accessories", price: 279, originalPrice: null, rating: 4.7, reviews: 1089, badge: "Limited", description: "Aircraft aluminum chassis with custom linear switches at 45g actuation. Every keystroke is a precisely engineered event.", image: "⌨️", gradient: "linear-gradient(135deg,#0d0a0a,#200d0d)", tags: ["Linear Switches", "Aluminum", "Hot-Swap"] },
];

/* ─── UTILS ──────────────────────────────────────────────────────────────── */
const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const Stars = ({ rating, size = 12 }) => {
  const full = Math.floor(rating), half = rating % 1 >= 0.5;
  return (
    <span style={{ display: "inline-flex", gap: 1 }} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ fontSize: size, color: i < full ? "#c9a84c" : (i === full && half ? "#c9a84c" : "#2a2416"), lineHeight: 1 }}>
          {i < full ? "★" : (i === full && half ? "⯨" : "☆")}
        </span>
      ))}
    </span>
  );
};

const Badge = ({ label }) => {
  if (!label) return null;
  const colors = { "New": "#1a4a6b", "Bestseller": "#3a1a00", "Sale": "#4a0a0a", "Pro Pick": "#1a3a1a", "Popular": "#2a1a4a", "Editor's Choice": "#3a2a00", "Limited": "#4a1a2a" };
  return (
    <span style={{ background: colors[label] || "#1a1a1a", border: `1px solid ${colors[label] || "var(--border)"}`, color: "var(--gold-light)", fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "2px 8px", borderRadius: 99 }}>
      {label}
    </span>
  );
};

/* ─── SKELETON CARDS ─────────────────────────────────────────────────────── */
const SkeletonCard = () => (
  <article aria-hidden="true" style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "8px", overflow: "hidden" }}>
    <div className="skeleton" style={{ height: 220 }} />
    <div style={{ padding: 20 }}>
      <div className="skeleton" style={{ height: 12, width: "40%", marginBottom: 10 }} />
      <div className="skeleton" style={{ height: 18, width: "80%", marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 14, width: "60%", marginBottom: 16 }} />
      <div className="skeleton" style={{ height: 36, width: "100%" }} />
    </div>
  </article>
);

/* ─── TOAST ──────────────────────────────────────────────────────────────── */
const Toast = ({ toasts }) => (
  <div role="status" aria-live="polite" aria-atomic="true" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 10000, display: "flex", flexDirection: "column", gap: 8, maxWidth: 320, pointerEvents: "none" }}>
    {toasts.map(t => (
      <div key={t.id} style={{ background: "var(--bg-card)", border: `1px solid ${t.type === "success" ? "rgba(39,174,96,0.4)" : t.type === "error" ? "rgba(192,57,43,0.4)" : "var(--border-strong)"}`, borderRadius: "var(--radius-lg)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, animation: "toastIn 0.3s ease both", boxShadow: "var(--shadow)" }}>
        <span style={{ fontSize: 18 }}>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"}</span>
        <span style={{ fontSize: 13, color: "var(--cream)", fontWeight: 500 }}>{t.message}</span>
      </div>
    ))}
  </div>
);

/* ─── NAVBAR ─────────────────────────────────────────────────────────────── */
const Navbar = ({ cartCount, onCartOpen, onAdminOpen, searchQuery, setSearchQuery, onSearch, cartBounce }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  return (
    <>
      <header role="banner" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(10,9,6,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all var(--transition)",
        padding: "0 clamp(16px,4vw,48px)",
      }}>
        <nav role="navigation" aria-label="Main navigation" style={{ height: 64, display: "flex", alignItems: "center", gap: 16, maxWidth: 1400, margin: "0 auto" }}>
          {/* Logo */}
          <a href="#hero" aria-label="AURUM Home" style={{ textDecoration: "none", flexShrink: 0 }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: "var(--gold)", letterSpacing: "0.15em" }}>AURUM</span>
          </a>

          {/* Desktop nav links */}
          <div className="hide-mobile" style={{ display: "flex", gap: 8, marginLeft: 32 }}>
            {CATEGORIES.filter(c => c !== "All").map(c => (
              <a key={c} href={`#products`} onClick={() => onSearch("", c)} style={{ color: "var(--cream-dim)", fontSize: 13, fontWeight: 500, letterSpacing: "0.04em", textDecoration: "none", padding: "6px 12px", borderRadius: 99, transition: "all var(--transition)" }}
                onMouseEnter={e => { e.target.style.color = "var(--cream)"; e.target.style.background = "var(--bg-hover)"; }}
                onMouseLeave={e => { e.target.style.color = "var(--cream-dim)"; e.target.style.background = "transparent"; }}>
                {c}
              </a>
            ))}
          </div>

          <div style={{ flex: 1 }} />

          {/* Search bar (desktop) */}
          <div className="hide-mobile" style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 99, padding: "6px 14px", gap: 8, transition: "border-color var(--transition)" }}
              onFocusCapture={e => e.currentTarget.style.borderColor = "var(--border-strong)"}
              onBlurCapture={e => e.currentTarget.style.borderColor = "var(--border)"}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cream-muted)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input ref={searchRef} type="search" placeholder="Search products…" aria-label="Search products" value={searchQuery} onChange={e => { setSearchQuery(e.target.value); onSearch(e.target.value); }}
                style={{ background: "none", border: "none", outline: "none", fontSize: 13, width: 180, color: "var(--cream)", caretColor: "var(--gold)" }} />
              {searchQuery && <button onClick={() => { setSearchQuery(""); onSearch(""); }} aria-label="Clear search" style={{ color: "var(--cream-muted)", fontSize: 16, lineHeight: 1 }}>×</button>}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {/* Mobile search toggle */}
            <button className="hide-tablet-up" onClick={() => setSearchOpen(!searchOpen)} aria-label="Toggle search" style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 99, transition: "background var(--transition)" }}
              onMouseEnter={e => e.target.style.background = "var(--bg-hover)"}
              onMouseLeave={e => e.target.style.background = "transparent"}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>

            {/* Admin */}
            <button onClick={onAdminOpen} aria-label="Admin panel" title="Admin Panel" style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 99, transition: "background var(--transition)", color: "var(--cream-dim)" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><circle cx="17.5" cy="17.5" r="3.5"/></svg>
            </button>

            {/* Cart */}
            <button onClick={onCartOpen} aria-label={`Shopping cart, ${cartCount} item${cartCount !== 1 ? "s" : ""}`} style={{ position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 99, transition: "background var(--transition)" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="2" style={{ animation: cartBounce ? "cartBounce 0.4s ease" : "none" }}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              {cartCount > 0 && (
                <span aria-hidden="true" style={{ position: "absolute", top: 4, right: 4, background: "var(--gold)", color: "#000", borderRadius: 99, width: 17, height: 17, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button className="hide-tablet-up" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 99 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="2">
                {mobileMenuOpen ? <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></> : <><path d="M3 12h18"/><path d="M3 6h18"/><path d="M3 18h18"/></>}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile search */}
        {searchOpen && (
          <div style={{ padding: "0 16px 12px", animation: "fadeIn 0.2s ease" }}>
            <div style={{ display: "flex", alignItems: "center", background: "var(--bg-card)", border: "1px solid var(--border-strong)", borderRadius: 99, padding: "8px 16px", gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cream-muted)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input type="search" placeholder="Search products…" aria-label="Search products" value={searchQuery} onChange={e => { setSearchQuery(e.target.value); onSearch(e.target.value); }}
                style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 14, color: "var(--cream)", caretColor: "var(--gold)" }} autoFocus />
            </div>
          </div>
        )}
      </header>

      {/* Mobile nav drawer */}
      {mobileMenuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Navigation menu" style={{ position: "fixed", inset: 0, zIndex: 999 }}>
          <div onClick={() => setMobileMenuOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)" }} />
          <nav style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 280, background: "var(--bg-2)", borderRight: "1px solid var(--border)", padding: "80px 24px 24px", animation: "slideInLeft 0.3s ease" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--cream-muted)", marginBottom: 16 }}>Categories</p>
            {CATEGORIES.map(c => (
              <a key={c} href="#products" onClick={() => { onSearch("", c); setMobileMenuOpen(false); }}
                style={{ display: "block", padding: "12px 0", color: "var(--cream)", fontSize: 18, fontFamily: "var(--font-display)", fontWeight: 500, borderBottom: "1px solid var(--border)", textDecoration: "none", transition: "color var(--transition)" }}
                onMouseEnter={e => e.target.style.color = "var(--gold)"}
                onMouseLeave={e => e.target.style.color = "var(--cream)"}>
                {c}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

/* ─── HERO ───────────────────────────────────────────────────────────────── */
const Hero = ({ onShop }) => (
  <section id="hero" aria-label="Hero" style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "80px clamp(16px,6vw,80px) 60px" }}>
    {/* Background layers */}
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 70% at 50% 60%, rgba(201,168,76,0.06) 0%, transparent 70%)" }} />
    <div aria-hidden="true" style={{ position: "absolute", top: "20%", right: "5%", width: "clamp(200px,40vw,500px)", height: "clamp(200px,40vw,500px)", background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)", borderRadius: "50%" }} />
    {/* Geometric accent */}
    <div aria-hidden="true" style={{ position: "absolute", top: "15%", right: "8%", width: 1, height: "clamp(60px,15vh,140px)", background: "linear-gradient(to bottom, transparent, var(--gold), transparent)", opacity: 0.4 }} />
    <div aria-hidden="true" style={{ position: "absolute", bottom: "20%", left: "6%", width: "clamp(40px,8vw,80px)", height: "clamp(40px,8vw,80px)", border: "1px solid var(--border-strong)", borderRadius: "50%", opacity: 0.3 }} />

    <div style={{ maxWidth: 720, textAlign: "center", position: "relative" }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 24, animation: "heroReveal 0.8s 0.1s ease both", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <span style={{ width: 32, height: 1, background: "var(--gold)", display: "inline-block" }} />
        Curated Objects
        <span style={{ width: 32, height: 1, background: "var(--gold)", display: "inline-block" }} />
      </p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.6rem,7vw,5.5rem)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.01em", color: "var(--cream)", animation: "heroReveal 0.8s 0.2s ease both" }}>
        Technology<br/>
        <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Elevated</em> to Art
      </h1>
      <p style={{ fontSize: "clamp(15px,2vw,18px)", color: "var(--cream-dim)", lineHeight: 1.75, marginTop: 28, maxWidth: 480, margin: "28px auto 0", animation: "heroReveal 0.8s 0.35s ease both", fontWeight: 300 }}>
        A carefully edited selection of premium hardware and accessories — chosen for those who refuse to settle.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 44, animation: "heroReveal 0.8s 0.5s ease both" }}>
        <button onClick={onShop} style={{ background: "var(--gold)", color: "#0a0906", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 36px", borderRadius: 99, transition: "all var(--transition)", border: "none" }}
          onMouseEnter={e => { e.target.style.background = "var(--gold-light)"; e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(201,168,76,0.3)"; }}
          onMouseLeave={e => { e.target.style.background = "var(--gold)"; e.target.style.transform = "none"; e.target.style.boxShadow = "none"; }}>
          Explore Collection
        </button>
        <button onClick={onShop} style={{ background: "transparent", color: "var(--cream)", fontSize: 13, fontWeight: 500, letterSpacing: "0.06em", padding: "14px 28px", borderRadius: 99, border: "1px solid var(--border-strong)", transition: "all var(--transition)" }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-hover)"; e.currentTarget.style.borderColor = "var(--border-strong)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--border-strong)"; }}>
          View all products →
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: "clamp(24px,4vw,56px)", justifyContent: "center", marginTop: 64, paddingTop: 48, borderTop: "1px solid var(--border)", animation: "heroReveal 0.8s 0.65s ease both" }}>
        {[["8,400+", "Happy customers"], ["100%", "Authentic products"], ["4.8★", "Average rating"]].map(([num, label]) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 500, color: "var(--cream)" }}>{num}</div>
            <div style={{ fontSize: 11, color: "var(--cream-muted)", letterSpacing: "0.06em", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Scroll cue */}
    <div aria-hidden="true" style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.4, animation: "heroReveal 0.8s 0.8s ease both" }}>
      <span style={{ fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cream-muted)" }}>scroll</span>
      <div style={{ width: 1, height: 32, background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
    </div>
  </section>
);

/* ─── PRODUCT CARD ───────────────────────────────────────────────────────── */
const ProductCard = ({ product, onAdd, onOpen, delay = 0 }) => {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article
      tabIndex={0}
      role="button"
      aria-label={`${product.name}, ${fmt(product.price)}, ${product.rating} stars. Click for details.`}
      onClick={() => onOpen(product)}
      onKeyDown={e => e.key === "Enter" && onOpen(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${hovered ? "var(--border-strong)" : "var(--border)"}`,
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all var(--transition)",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.5), var(--shadow-gold)" : "none",
        animation: `fadeUp 0.5s ${delay}s ease both`,
        display: "flex",
        flexDirection: "column",
      }}>

      {/* Image area */}
      <div style={{ position: "relative", background: product.gradient, height: 220, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
        <span aria-hidden="true" role="img" style={{ fontSize: "clamp(60px,10vw,90px)", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))", transition: "transform 0.4s ease", transform: hovered ? "scale(1.08) translateY(-4px)" : "scale(1)" }}>
          {product.image}
        </span>
        <div style={{ position: "absolute", inset: 0, background: hovered ? "rgba(201,168,76,0.04)" : "transparent", transition: "background var(--transition)" }} />
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Badge label={product.badge} />
        </div>
        {product.originalPrice && (
          <div style={{ position: "absolute", top: 12, right: 12, background: "var(--red)", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99 }}>
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
        <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 6 }}>{product.category}</p>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 500, color: "var(--cream)", lineHeight: 1.25, marginBottom: 8 }}>{product.name}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 11, color: "var(--cream-muted)" }}>({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 16, flex: 1 }}>
          {product.tags.map(t => (
            <span key={t} style={{ fontSize: 10, background: "var(--bg-hover)", border: "1px solid var(--border)", borderRadius: 99, padding: "2px 8px", color: "var(--cream-muted)", letterSpacing: "0.04em" }}>{t}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "var(--cream)" }}>{fmt(product.price)}</span>
            {product.originalPrice && <span style={{ fontSize: 13, color: "var(--cream-muted)", textDecoration: "line-through", marginLeft: 6 }}>{fmt(product.originalPrice)}</span>}
          </div>
          <button
            onClick={handleAdd}
            aria-label={added ? "Added to cart" : `Add ${product.name} to cart`}
            style={{
              background: added ? "var(--green)" : "var(--gold-dim)",
              border: `1px solid ${added ? "rgba(39,174,96,0.5)" : "var(--border-strong)"}`,
              color: added ? "#fff" : "var(--gold)",
              fontSize: 12, fontWeight: 600, letterSpacing: "0.06em",
              padding: "8px 16px", borderRadius: 99,
              transition: "all var(--transition)",
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => { if (!added) { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "#000"; } }}
            onMouseLeave={e => { if (!added) { e.currentTarget.style.background = "var(--gold-dim)"; e.currentTarget.style.color = "var(--gold)"; } }}>
            {added ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </article>
  );
};

/* ─── PRODUCT GRID ───────────────────────────────────────────────────────── */
const ProductGrid = ({ products, onAdd, onOpen, loading, activeCategory, setActiveCategory, searchQuery }) => (
  <section id="products" aria-label="Products" style={{ padding: "80px clamp(16px,5vw,64px)", maxWidth: 1400, margin: "0 auto" }}>
    <div style={{ marginBottom: 48 }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 8 }}>The Collection</p>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, color: "var(--cream)" }}>
        {searchQuery ? `Results for "${searchQuery}"` : "All Products"}
      </h2>
    </div>

    {/* Category filter */}
    <div role="group" aria-label="Filter by category" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
      {CATEGORIES.map(c => (
        <button key={c} onClick={() => setActiveCategory(c)} aria-pressed={activeCategory === c}
          style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", padding: "8px 20px", borderRadius: 99, transition: "all var(--transition)", border: "1px solid", cursor: "pointer",
            background: activeCategory === c ? "var(--gold)" : "transparent",
            borderColor: activeCategory === c ? "var(--gold)" : "var(--border)",
            color: activeCategory === c ? "#000" : "var(--cream-muted)" }}>
          {c}
        </button>
      ))}
      <span style={{ marginLeft: "auto", alignSelf: "center", fontSize: 12, color: "var(--cream-muted)" }}>
        {products.length} product{products.length !== 1 ? "s" : ""}
      </span>
    </div>

    {/* Grid */}
    {loading ? (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,280px),1fr))", gap: 20 }}>
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    ) : products.length === 0 ? (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>◎</div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--cream)", marginBottom: 8 }}>Nothing found</h3>
        <p style={{ color: "var(--cream-muted)" }}>Try a different search or category.</p>
      </div>
    ) : (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,280px),1fr))", gap: 20 }}>
        {products.map((p, i) => <ProductCard key={p.id} product={p} onAdd={onAdd} onOpen={onOpen} delay={i * 0.05} />)}
      </div>
    )}
  </section>
);

/* ─── PRODUCT MODAL ──────────────────────────────────────────────────────── */
const ProductModal = ({ product, onClose, onAdd }) => {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) onAdd(product);
    setAdded(true);
    setTimeout(() => { setAdded(false); onClose(); }, 1200);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={product.name} ref={overlayRef}
      onClick={e => e.target === overlayRef.current && onClose()}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px clamp(12px,4vw,40px)", backdropFilter: "blur(8px)", animation: "fadeIn 0.2s ease" }}>

      <div style={{ background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 12, maxWidth: 840, width: "100%", maxHeight: "90dvh", overflow: "auto", animation: "scaleIn 0.3s ease" }}>
        {/* Close */}
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "16px 20px 0" }}>
          <button onClick={onClose} aria-label="Close modal" style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 99, border: "1px solid var(--border)", color: "var(--cream-dim)", transition: "all var(--transition)", fontSize: 18 }}
            onMouseEnter={e => { e.target.style.background = "var(--bg-hover)"; e.target.style.color = "var(--cream)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--cream-dim)"; }}>
            ×
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 0 }}>
          {/* Image */}
          <div style={{ background: product.gradient, minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0 0 0 12px" }}>
            <span role="img" aria-label={product.name} style={{ fontSize: "clamp(80px,12vw,120px)", filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.5))" }}>{product.image}</span>
          </div>

          {/* Details */}
          <div style={{ padding: "24px 28px 32px" }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              <Badge label={product.badge} />
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", padding: "2px 8px", border: "1px solid var(--border)", borderRadius: 99 }}>{product.category}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 400, color: "var(--cream)", lineHeight: 1.2, marginBottom: 12 }}>{product.name}</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <Stars rating={product.rating} size={14} />
              <span style={{ fontSize: 13, color: "var(--cream-muted)" }}>{product.rating} · {product.reviews.toLocaleString()} reviews</span>
            </div>
            <p style={{ fontSize: 14, color: "var(--cream-dim)", lineHeight: 1.8, marginBottom: 24 }}>{product.description}</p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 28 }}>
              {product.tags.map(t => (
                <span key={t} style={{ fontSize: 11, background: "var(--bg-hover)", border: "1px solid var(--border)", borderRadius: 99, padding: "4px 12px", color: "var(--cream-muted)" }}>{t}</span>
              ))}
            </div>

            {/* Price + Qty */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <div>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 500, color: "var(--cream)" }}>{fmt(product.price)}</span>
                {product.originalPrice && <span style={{ fontSize: 14, color: "var(--cream-muted)", textDecoration: "line-through", marginLeft: 8 }}>{fmt(product.originalPrice)}</span>}
              </div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, border: "1px solid var(--border)", borderRadius: 99, padding: "4px 8px" }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity" style={{ width: 28, height: 28, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream)", fontSize: 18, transition: "background var(--transition)" }}
                  onMouseEnter={e => e.target.style.background = "var(--bg-hover)"}
                  onMouseLeave={e => e.target.style.background = "transparent"}>−</button>
                <span style={{ width: 28, textAlign: "center", fontWeight: 600 }} aria-live="polite" aria-label={`Quantity: ${qty}`}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} aria-label="Increase quantity" style={{ width: 28, height: 28, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream)", fontSize: 18, transition: "background var(--transition)" }}
                  onMouseEnter={e => e.target.style.background = "var(--bg-hover)"}
                  onMouseLeave={e => e.target.style.background = "transparent"}>+</button>
              </div>
            </div>

            <button onClick={handleAdd}
              style={{ width: "100%", padding: "14px", borderRadius: 99, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", transition: "all var(--transition)", border: "none",
                background: added ? "var(--green)" : "var(--gold)", color: added ? "#fff" : "#000" }}>
              {added ? "✓ Added to Cart!" : `Add ${qty > 1 ? `${qty}x ` : ""}to Cart — ${fmt(product.price * qty)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── CART SIDEBAR ───────────────────────────────────────────────────────── */
const CartSidebar = ({ cart, onClose, onUpdate, onRemove, onCheckout }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Shopping cart"
      style={{ position: "fixed", inset: 0, zIndex: 3000, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", animation: "fadeIn 0.2s ease" }} />
      <aside style={{ position: "relative", width: "min(440px,100vw)", height: "100%", background: "var(--bg-2)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", animation: "slideInRight 0.3s cubic-bezier(0.4,0,0.2,1)" }}>
        {/* Header */}
        <div style={{ padding: "24px 24px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "var(--cream)" }}>Your Cart</h2>
            <p style={{ fontSize: 12, color: "var(--cream-muted)" }}>{count} item{count !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={onClose} aria-label="Close cart" style={{ width: 36, height: 36, border: "1px solid var(--border)", borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream-dim)", fontSize: 20, transition: "all var(--transition)" }}
            onMouseEnter={e => { e.target.style.background = "var(--bg-hover)"; e.target.style.color = "var(--cream)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--cream-dim)"; }}>
            ×
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px 0" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 24px" }}>
              <div style={{ fontSize: 40, marginBottom: 16, opacity: 0.4 }}>🛒</div>
              <p style={{ color: "var(--cream-muted)" }}>Your cart is empty</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 16, padding: "16px 24px", borderBottom: "1px solid var(--border)", animation: "fadeIn 0.3s ease" }}>
              <div style={{ width: 64, height: 64, background: item.gradient, borderRadius: "var(--radius)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 28 }} aria-hidden="true">{item.image}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 500, color: "var(--cream)", lineHeight: 1.2, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                <p style={{ fontSize: 12, color: "var(--cream-muted)", marginBottom: 10 }}>{fmt(item.price)} each</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, border: "1px solid var(--border)", borderRadius: 99, padding: "2px 6px" }}>
                    <button onClick={() => onUpdate(item.id, item.qty - 1)} aria-label="Decrease quantity" style={{ width: 24, height: 24, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream)", fontSize: 16 }}>−</button>
                    <span style={{ width: 24, textAlign: "center", fontSize: 13, fontWeight: 600 }}>{item.qty}</span>
                    <button onClick={() => onUpdate(item.id, item.qty + 1)} aria-label="Increase quantity" style={{ width: 24, height: 24, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream)", fontSize: 16 }}>+</button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 500, color: "var(--cream)" }}>{fmt(item.price * item.qty)}</span>
                    <button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`} style={{ color: "var(--cream-muted)", fontSize: 18, transition: "color var(--transition)" }}
                      onMouseEnter={e => e.target.style.color = "var(--red)"}
                      onMouseLeave={e => e.target.style.color = "var(--cream-muted)"}>⊗</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px 28px", borderTop: "1px solid var(--border)", flexShrink: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontSize: 13, color: "var(--cream-muted)", fontWeight: 500 }}>Total</span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 500, color: "var(--cream)" }}>{fmt(total)}</span>
            </div>
            <button onClick={onCheckout} style={{ width: "100%", padding: "14px", borderRadius: 99, background: "var(--gold)", color: "#000", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", border: "none", transition: "all var(--transition)" }}
              onMouseEnter={e => { e.target.style.background = "var(--gold-light)"; e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.target.style.background = "var(--gold)"; e.target.style.transform = "none"; }}>
              Proceed to Checkout
            </button>
            <button onClick={onClose} style={{ width: "100%", padding: "10px", borderRadius: 99, background: "transparent", color: "var(--cream-muted)", fontSize: 13, marginTop: 8, border: "none", transition: "color var(--transition)" }}
              onMouseEnter={e => e.target.style.color = "var(--cream)"}
              onMouseLeave={e => e.target.style.color = "var(--cream-muted)"}>
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

/* ─── CHECKOUT ───────────────────────────────────────────────────────────── */
const Checkout = ({ cart, onClose, onSuccess }) => {
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "", card: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.includes("@")) e.email = "Valid email is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!/^\d{4,6}$/.test(form.zip)) e.zip = "Valid zip code required";
    if (!/^\d{13,19}$/.test(form.card.replace(/\s/g, ""))) e.card = "Valid card number required";
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = "Format: MM/YY";
    if (!/^\d{3,4}$/.test(form.cvv)) e.cvv = "3–4 digits required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    onSuccess();
  };

  const field = (id, label, placeholder, type = "text", autoComplete = "") => {
    const fmtCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    const fmtExpiry = (v) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };

    const handleChange = (e) => {
      let val = e.target.value;
      if (id === "card") val = fmtCard(val);
      if (id === "expiry") val = fmtExpiry(val);
      if (id === "cvv") val = val.replace(/\D/g, "").slice(0, 4);
      if (id === "zip") val = val.replace(/\D/g, "").slice(0, 6);
      setForm(f => ({ ...f, [id]: val }));
      if (errors[id]) setErrors(er => ({ ...er, [id]: undefined }));
    };

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor={`checkout-${id}`} style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--cream-muted)" }}>{label}</label>
        <input id={`checkout-${id}`} type={type} placeholder={placeholder} value={form[id]} onChange={handleChange} autoComplete={autoComplete}
          aria-describedby={errors[id] ? `checkout-${id}-error` : undefined}
          aria-invalid={!!errors[id]}
          style={{ background: "var(--bg)", border: `1px solid ${errors[id] ? "var(--red)" : "var(--border)"}`, borderRadius: "var(--radius)", padding: "12px 16px", fontSize: 14, color: "var(--cream)", outline: "none", transition: "border-color var(--transition)", caretColor: "var(--gold)" }}
          onFocus={e => { if (!errors[id]) e.target.style.borderColor = "var(--border-strong)"; }}
          onBlur={e => { if (!errors[id]) e.target.style.borderColor = "var(--border)"; }} />
        {errors[id] && <p id={`checkout-${id}-error`} role="alert" style={{ fontSize: 11, color: "var(--red)", display: "flex", alignItems: "center", gap: 4 }}>⚠ {errors[id]}</p>}
      </div>
    );
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Checkout" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 4000, overflow: "auto", backdropFilter: "blur(8px)", animation: "fadeIn 0.2s ease" }}>
      <div style={{ minHeight: "100%", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(20px,4vh,60px) clamp(12px,4vw,24px)" }}>
        <div style={{ width: "100%", maxWidth: 760, background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden", animation: "scaleIn 0.3s ease" }}>
          {/* Header */}
          <div style={{ padding: "24px 28px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 400, color: "var(--cream)" }}>Checkout</h2>
            <button onClick={onClose} aria-label="Close checkout" style={{ color: "var(--cream-muted)", fontSize: 24, transition: "color var(--transition)" }}
              onMouseEnter={e => e.target.style.color = "var(--cream)"}
              onMouseLeave={e => e.target.style.color = "var(--cream-muted)"}>×</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: 0 }}>
            {/* Form */}
            <div style={{ padding: "28px", borderRight: "1px solid var(--border)" }}>
              <fieldset style={{ border: "none", marginBottom: 28 }}>
                <legend style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500, color: "var(--gold)", marginBottom: 20, display: "block" }}>Contact & Shipping</legend>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {field("name", "Full Name", "John Appleseed", "text", "name")}
                  {field("email", "Email Address", "john@example.com", "email", "email")}
                  {field("address", "Street Address", "123 Main Street", "text", "street-address")}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12 }}>
                    {field("city", "City", "New York")}
                    {field("zip", "ZIP", "10001")}
                  </div>
                </div>
              </fieldset>

              <fieldset style={{ border: "none" }}>
                <legend style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500, color: "var(--gold)", marginBottom: 20, display: "block" }}>Payment (Demo)</legend>
                <div style={{ background: "var(--gold-dim)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "10px 14px", marginBottom: 16, fontSize: 12, color: "var(--gold-light)" }}>
                  🔒 This is a demo — no real charges will be made
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {field("card", "Card Number", "1234 5678 9012 3456", "text", "cc-number")}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {field("expiry", "Expiry", "MM/YY", "text", "cc-exp")}
                    {field("cvv", "CVV", "123", "text", "cc-csc")}
                  </div>
                </div>
              </fieldset>
            </div>

            {/* Order summary */}
            <div style={{ padding: "28px", background: "var(--bg-card)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500, color: "var(--gold)", marginBottom: 20 }}>Order Summary</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24, maxHeight: 280, overflow: "auto" }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ width: 44, height: 44, background: item.gradient, borderRadius: "var(--radius)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{item.image}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 500, color: "var(--cream)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                      <p style={{ fontSize: 11, color: "var(--cream-muted)" }}>× {item.qty}</p>
                    </div>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "var(--cream)", flexShrink: 0 }}>{fmt(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                {[["Subtotal", fmt(total)], ["Shipping", "Free"], ["Tax (0%)", "Demo"]].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--cream-muted)" }}>
                    <span>{l}</span><span>{v}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontWeight: 600, color: "var(--cream)" }}>Total</span>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "var(--cream)" }}>{fmt(total)}</span>
                </div>
              </div>
              <button onClick={handleSubmit} disabled={loading} aria-busy={loading}
                style={{ width: "100%", marginTop: 24, padding: "14px", borderRadius: 99, background: loading ? "var(--bg-hover)" : "var(--gold)", color: loading ? "var(--cream-muted)" : "#000", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", border: "none", transition: "all var(--transition)", cursor: loading ? "wait" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                {loading ? (
                  <><span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "var(--cream)", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} /><span>Processing…</span></>
                ) : "Place Order →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── SUCCESS MODAL ──────────────────────────────────────────────────────── */
const SuccessModal = ({ onClose }) => (
  <div role="dialog" aria-modal="true" aria-label="Order confirmed" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 5000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(12px)", animation: "fadeIn 0.3s ease" }}>
    <div style={{ maxWidth: 480, width: "100%", background: "var(--bg-2)", border: "1px solid rgba(39,174,96,0.3)", borderRadius: 16, padding: "48px 36px", textAlign: "center", animation: "scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}>
      <div style={{ width: 72, height: 72, background: "rgba(39,174,96,0.12)", border: "2px solid var(--green)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 32 }}>✓</div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 400, color: "var(--cream)", marginBottom: 12 }}>Order Confirmed!</h2>
      <p style={{ fontSize: 15, color: "var(--cream-muted)", lineHeight: 1.7, marginBottom: 8 }}>Thank you for your demo purchase. In a real store, your order details would be sent to your email.</p>
      <p style={{ fontSize: 12, color: "var(--gold)", letterSpacing: "0.08em", marginBottom: 36 }}>Order #AUR-{Math.random().toString(36).slice(2,8).toUpperCase()}</p>
      <button onClick={onClose} style={{ background: "var(--gold)", color: "#000", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", padding: "12px 36px", borderRadius: 99, border: "none", transition: "all var(--transition)", cursor: "pointer" }}
        onMouseEnter={e => e.target.style.background = "var(--gold-light)"}
        onMouseLeave={e => e.target.style.background = "var(--gold)"}>
        Continue Shopping
      </button>
    </div>
  </div>
);

/* ─── ADMIN PANEL ────────────────────────────────────────────────────────── */
const AdminPanel = ({ products, onClose, onAdd, onDelete, onUpdate }) => {
  const [tab, setTab] = useState("products");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", category: "Audio", price: "", badge: "", description: "" });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleSubmit = () => {
    if (!form.name || !form.price) return;
    const product = { id: Date.now(), name: form.name, category: form.category, price: Number(form.price), originalPrice: null, rating: 4.5, reviews: 0, badge: form.badge || null, description: form.description || "A premium product.", image: "📦", gradient: "linear-gradient(135deg,#0d0d0d,#1a1a1a)", tags: [form.category] };
    if (editing) { onUpdate(editing, product); setEditing(null); }
    else onAdd(product);
    setForm({ name: "", category: "Audio", price: "", badge: "", description: "" });
    setTab("products");
  };

  const InputField = ({ label, id, value, onChange, placeholder, type = "text" }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label htmlFor={`admin-${id}`} style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--cream-muted)" }}>{label}</label>
      <input id={`admin-${id}`} type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "10px 14px", fontSize: 14, color: "var(--cream)", outline: "none", caretColor: "var(--gold)", transition: "border-color var(--transition)" }}
        onFocus={e => e.target.style.borderColor = "var(--border-strong)"}
        onBlur={e => e.target.style.borderColor = "var(--border)"} />
    </div>
  );

  return (
    <div role="dialog" aria-modal="true" aria-label="Admin Panel" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 6000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px clamp(12px,4vw,24px)", backdropFilter: "blur(12px)", animation: "fadeIn 0.2s ease" }}>
      <div style={{ width: "100%", maxWidth: 900, background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 12, maxHeight: "90dvh", overflow: "auto", animation: "scaleIn 0.3s ease" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "var(--bg-2)", zIndex: 1 }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "var(--cream)" }}>Admin Panel</h2>
            <p style={{ fontSize: 11, color: "var(--gold)", marginTop: 2 }}>AURUM Demo Dashboard</p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 4, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 99, padding: 4 }}>
              {["products", "add"].map(t => (
                <button key={t} onClick={() => { setTab(t); setEditing(null); }} aria-pressed={tab === t}
                  style={{ fontSize: 12, fontWeight: 600, padding: "6px 14px", borderRadius: 99, border: "none", transition: "all var(--transition)", background: tab === t ? "var(--gold)" : "transparent", color: tab === t ? "#000" : "var(--cream-muted)", letterSpacing: "0.04em", textTransform: "capitalize" }}>
                  {t === "add" ? (editing ? "✎ Edit" : "+ Add") : "Products"}
                </button>
              ))}
            </div>
            <button onClick={onClose} aria-label="Close admin panel" style={{ width: 36, height: 36, border: "1px solid var(--border)", borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream-dim)", fontSize: 20, transition: "all var(--transition)" }}
              onMouseEnter={e => { e.target.style.background = "var(--bg-hover)"; e.target.style.color = "var(--cream)"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--cream-dim)"; }}>×</button>
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          {tab === "products" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,280px),1fr))", gap: 12 }}>
                {products.map(p => (
                  <div key={p.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: 16, display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ width: 48, height: 48, background: p.gradient, borderRadius: "var(--radius)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{p.image}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 500, color: "var(--cream)", marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</p>
                      <p style={{ fontSize: 11, color: "var(--cream-muted)", marginBottom: 10 }}>{p.category} · {fmt(p.price)}</p>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => { setEditing(p.id); setForm({ name: p.name, category: p.category, price: String(p.price), badge: p.badge || "", description: p.description }); setTab("add"); }}
                          style={{ fontSize: 11, padding: "4px 10px", border: "1px solid var(--border)", borderRadius: 99, color: "var(--cream-muted)", background: "transparent", transition: "all var(--transition)" }}
                          onMouseEnter={e => { e.target.style.borderColor = "var(--gold)"; e.target.style.color = "var(--gold)"; }}
                          onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--cream-muted)"; }}>
                          Edit
                        </button>
                        <button onClick={() => onDelete(p.id)} aria-label={`Delete ${p.name}`}
                          style={{ fontSize: 11, padding: "4px 10px", border: "1px solid transparent", borderRadius: 99, color: "var(--cream-muted)", background: "transparent", transition: "all var(--transition)" }}
                          onMouseEnter={e => { e.target.style.borderColor = "var(--red)"; e.target.style.color = "var(--red)"; }}
                          onMouseLeave={e => { e.target.style.borderColor = "transparent"; e.target.style.color = "var(--cream-muted)"; }}>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "add" && (
            <div style={{ maxWidth: 560 }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 400, color: "var(--cream)", marginBottom: 24 }}>
                {editing ? "Edit Product" : "Add New Product"}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <InputField label="Product Name" id="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Quantum Earbuds" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label htmlFor="admin-category" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--cream-muted)", display: "block", marginBottom: 6 }}>Category</label>
                    <select id="admin-category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "10px 14px", fontSize: 14, color: "var(--cream)", outline: "none" }}>
                      {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <InputField label="Price ($)" id="price" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="299" />
                </div>
                <InputField label="Badge (optional)" id="badge" value={form.badge} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))} placeholder="New, Sale, Popular…" />
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label htmlFor="admin-desc" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--cream-muted)" }}>Description</label>
                  <textarea id="admin-desc" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Short product description…" rows={3}
                    style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "10px 14px", fontSize: 14, color: "var(--cream)", outline: "none", resize: "vertical", caretColor: "var(--gold)", transition: "border-color var(--transition)" }}
                    onFocus={e => e.target.style.borderColor = "var(--border-strong)"}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
                <div style={{ display: "flex", gap: 10, paddingTop: 8 }}>
                  <button onClick={handleSubmit} style={{ flex: 1, padding: "12px", borderRadius: 99, background: "var(--gold)", color: "#000", fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", border: "none", transition: "all var(--transition)" }}
                    onMouseEnter={e => e.target.style.background = "var(--gold-light)"}
                    onMouseLeave={e => e.target.style.background = "var(--gold)"}>
                    {editing ? "Save Changes" : "Add Product"}
                  </button>
                  {editing && (
                    <button onClick={() => { setEditing(null); setForm({ name: "", category: "Audio", price: "", badge: "", description: "" }); setTab("products"); }}
                      style={{ padding: "12px 20px", borderRadius: 99, border: "1px solid var(--border)", background: "transparent", color: "var(--cream-muted)", fontSize: 13, transition: "all var(--transition)" }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-strong)"}
                      onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>Cancel</button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─── FOOTER ─────────────────────────────────────────────────────────────── */
const Footer = () => (
  <footer role="contentinfo" style={{ borderTop: "1px solid var(--border)", padding: "48px clamp(16px,5vw,64px) 32px", marginTop: 40 }}>
    <div style={{ maxWidth: 1400, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: 40, marginBottom: 48 }}>
        <div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--gold)", letterSpacing: "0.15em", marginBottom: 12 }}>AURUM</p>
          <p style={{ fontSize: 13, color: "var(--cream-muted)", lineHeight: 1.8 }}>Premium technology, curated for those who demand excellence in every detail.</p>
        </div>
        {[["Shop", ["All Products", "Audio", "Wearables", "Displays", "Accessories"]], ["Support", ["FAQ", "Shipping & Returns", "Warranty", "Contact Us"]], ["Company", ["About Us", "Press", "Careers", "Privacy Policy"]]].map(([title, links]) => (
          <div key={title}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--cream)", marginBottom: 16 }}>{title}</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {links.map(l => (
                <li key={l}><a href="#" style={{ fontSize: 13, color: "var(--cream-muted)", textDecoration: "none", transition: "color var(--transition)" }}
                  onMouseEnter={e => e.target.style.color = "var(--gold)"}
                  onMouseLeave={e => e.target.style.color = "var(--cream-muted)"}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ fontSize: 12, color: "var(--cream-muted)" }}>© 2026 AURUM. Demo store • Made by Mark Eugine — all products and transactions are fictional.</p>
        <p style={{ fontSize: 12, color: "var(--cream-muted)" }}>Crafted with precision ◆ React + Tailwind</p>
      </div>
    </div>
  </footer>
);

/* ─── ROOT APP ───────────────────────────────────────────────────────────── */
export default function App() {
  const [products, setProducts] = useState(PRODUCTS);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("aurum-cart") || "[]"); } catch { return []; }
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const productsRef = useRef(null);

  // Persist cart
  useEffect(() => {
    localStorage.setItem("aurum-cart", JSON.stringify(cart));
  }, [cart]);

  // Simulate initial load
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      return ex ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
                : [...prev, { ...product, qty: 1 }];
    });
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 400);
    addToast(`${product.name} added to cart`);
  }, [addToast]);

  const updateQty = useCallback((id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
    addToast("Item removed from cart", "info");
  }, [addToast]);

  const handleSearch = useCallback((q, cat) => {
    if (cat !== undefined) setActiveCategory(cat);
    if (q !== undefined) setSearchQuery(q);
  }, []);

  const filteredProducts = useMemo(() => {
    let p = products;
    if (activeCategory !== "All") p = p.filter(x => x.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      p = p.filter(x => x.name.toLowerCase().includes(q) || x.category.toLowerCase().includes(q) || x.tags.some(t => t.toLowerCase().includes(q)));
    }
    return p;
  }, [products, activeCategory, searchQuery]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="grain">
      <GlobalStyles />
      <a href="#products" style={{ position: "fixed", top: -100, left: 16, zIndex: 9999, background: "var(--gold)", color: "#000", padding: "8px 16px", borderRadius: 99, fontSize: 13, fontWeight: 700, textDecoration: "none", transition: "top 0.2s" }}
        onFocus={e => e.target.style.top = "16px"}
        onBlur={e => e.target.style.top = "-100px"}>
        Skip to products
      </a>

      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} onAdminOpen={() => setAdminOpen(true)}
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        onSearch={(q, cat) => handleSearch(q, cat)} cartBounce={cartBounce} />

      <main id="main" role="main">
        <Hero onShop={() => { document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }} />
        <ProductGrid products={filteredProducts} onAdd={addToCart} onOpen={setSelectedProduct}
          loading={loading} activeCategory={activeCategory} setActiveCategory={setActiveCategory} searchQuery={searchQuery} />
      </main>

      <Footer />

      {/* Overlays */}
      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />}
      {cartOpen && <CartSidebar cart={cart} onClose={() => setCartOpen(false)} onUpdate={updateQty} onRemove={removeFromCart} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />}
      {checkoutOpen && <Checkout cart={cart} onClose={() => setCheckoutOpen(false)} onSuccess={() => { setCheckoutOpen(false); setSuccessOpen(true); setCart([]); }} />}
      {successOpen && <SuccessModal onClose={() => setSuccessOpen(false)} />}
      {adminOpen && (
        <AdminPanel products={products} onClose={() => setAdminOpen(false)}
          onAdd={p => { setProducts(prev => [p, ...prev]); addToast("Product added!"); }}
          onDelete={id => { setProducts(prev => prev.filter(p => p.id !== id)); addToast("Product deleted", "info"); }}
          onUpdate={(id, updated) => { setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated, id } : p)); addToast("Product updated!"); }} />
      )}
      <Toast toasts={toasts} />
    </div>
  );
}
