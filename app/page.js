"use client"

import { useState, useEffect, useRef } from "react";
import {
  Star, Home, ShoppingBasket, Leaf, Sandwich, Info, MapPin,
  Cookie, Cake, Coffee, Sun, ShoppingCart, Package, Wheat,
  Clock, Phone, DollarSign, ChevronDown, ArrowRight, Heart,
  Award, Users, Sparkles, CheckCircle, Menu, X, Apple, Layers,
  Gift, Truck, CreditCard, Navigation
} from "lucide-react";

const COLORS = {
  ivory: "#F9F5EE",
  cream: "#F2EAD8",
  sage: "#8A9E85",
  sageDark: "#4A6741",
  forest: "#2D4A28",
  barnRed: "#8B2E16",
  charcoal: "#2C2C2C",
  wheat: "#C4A96A",
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&q=85&auto=format&fit=crop",
  donuts: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80&auto=format&fit=crop",
  pie: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&q=80&auto=format&fit=crop",
  pastries: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?w=800&q=80&auto=format&fit=crop",
  creamStick: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop",
  bulk: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80&auto=format&fit=crop",
  deli: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop",
  produce: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80&auto=format&fit=crop",
  bakery2: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80&auto=format&fit=crop",
  croissant: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=800&q=80&auto=format&fit=crop",
  cookies: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80&auto=format&fit=crop",
  cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80&auto=format&fit=crop",
};

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
  :root { --ivory:#F9F5EE; --cream:#F2EAD8; --sage:#8A9E85; --sage-dark:#4A6741; --forest:#2D4A28; --barn-red:#8B2E16; --charcoal:#2C2C2C; --wheat:#C4A96A; }
  html { scroll-behavior:smooth; }
  body { background:var(--ivory); color:var(--charcoal); font-family:'Jost',sans-serif; }

  .fade-in { opacity:0; transform:translateY(28px); transition:opacity 0.85s cubic-bezier(.4,0,.2,1), transform 0.85s cubic-bezier(.4,0,.2,1); }
  .fade-in.visible { opacity:1; transform:translateY(0); }

  .nav-link { position:relative; letter-spacing:0.12em; font-size:0.68rem; text-transform:uppercase; font-weight:400; color:var(--charcoal); transition:color 0.3s; background:none; border:none; cursor:pointer; font-family:'Jost',sans-serif; padding:0; }
  .nav-link::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1px; background:var(--barn-red); transition:width 0.3s ease; }
  .nav-link:hover::after, .nav-link.active::after { width:100%; }
  .nav-link:hover, .nav-link.active { color:var(--barn-red); }

  .btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 32px; background:var(--forest); color:var(--ivory); font-size:0.7rem; letter-spacing:0.15em; text-transform:uppercase; border:1px solid var(--forest); cursor:pointer; transition:all 0.3s ease; font-family:'Jost',sans-serif; }
  .btn-primary:hover { background:transparent; color:var(--forest); }
  .btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 32px; background:transparent; color:var(--forest); font-size:0.7rem; letter-spacing:0.15em; text-transform:uppercase; border:1px solid var(--forest); cursor:pointer; transition:all 0.3s ease; font-family:'Jost',sans-serif; }
  .btn-secondary:hover { background:var(--forest); color:var(--ivory); }
  .btn-red { display:inline-flex; align-items:center; gap:8px; padding:14px 32px; background:var(--barn-red); color:var(--ivory); font-size:0.7rem; letter-spacing:0.15em; text-transform:uppercase; border:1px solid var(--barn-red); cursor:pointer; transition:all 0.3s ease; font-family:'Jost',sans-serif; }
  .btn-red:hover { background:transparent; color:var(--barn-red); }
  .btn-light { display:inline-flex; align-items:center; gap:8px; padding:14px 36px; background:var(--ivory); color:var(--barn-red); font-size:0.7rem; letter-spacing:0.15em; text-transform:uppercase; border:none; cursor:pointer; transition:opacity 0.3s ease; font-family:'Jost',sans-serif; font-weight:500; }
  .btn-light:hover { opacity:0.88; }

  .feature-card { background:var(--cream); border:1px solid rgba(196,169,106,0.3); transition:transform 0.35s, box-shadow 0.35s; }
  .feature-card:hover { transform:translateY(-5px); box-shadow:0 24px 48px rgba(44,44,44,0.09); }

  .section-label { font-size:0.62rem; letter-spacing:0.28em; text-transform:uppercase; color:var(--wheat); font-family:'Jost',sans-serif; font-weight:400; }

  .icon-wrap { width:54px; height:54px; border-radius:50%; background:rgba(196,169,106,0.14); border:1px solid rgba(196,169,106,0.38); display:flex; align-items:center; justify-content:center; flex-shrink:0; }

  .img-card { overflow:hidden; position:relative; }
  .img-card img { width:100%; height:100%; object-fit:cover; transition:transform 0.6s ease; display:block; }
  .img-card:hover img { transform:scale(1.04); }

  .testimonial-bar { border-left:3px solid var(--wheat); padding-left:1.5rem; }

  .badge { display:inline-flex; align-items:center; gap:6px; padding:6px 14px; border:1px solid rgba(139,46,22,0.3); font-size:0.62rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--barn-red); background:rgba(139,46,22,0.05); white-space:nowrap; }

  .mobile-menu { transition:max-height 0.4s ease, opacity 0.4s ease; max-height:0; opacity:0; overflow:hidden; }
  .mobile-menu.open { max-height:500px; opacity:1; }

  .page-content { animation:pageIn 0.45s ease; }
  @keyframes pageIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }

  @media (max-width:768px) {
    .hide-mobile { display:none !important; }
    .show-mobile { display:flex !important; }
    .grid-2col { grid-template-columns:1fr !important; }
    .grid-3col { grid-template-columns:1fr 1fr !important; }
    .pastry-grid { grid-template-rows:auto !important; }
  }
  @media (min-width:769px) {
    .show-mobile { display:none !important; }
    .hide-mobile { display:flex !important; }
  }
`;

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}ms`;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref} className="fade-in" style={style}>{children}</div>;
}

function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    { id: "bakery", label: "Bakery" }, { id: "bulk", label: "Bulk Foods" },
    { id: "produce", label: "Produce" }, { id: "deli", label: "Deli" },
    { id: "about", label: "About" }, { id: "visit", label: "Visit" },
  ];
  const go = (id) => { setPage(id); setOpen(false); window.scrollTo(0, 0); };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? "rgba(249,245,238,0.97)" : "rgba(249,245,238,0.9)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${scrolled ? "rgba(196,169,106,0.35)" : "transparent"}`, transition: "all 0.4s ease" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
          <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: COLORS.forest, lineHeight: 1.1 }}>Raber's</div>
            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.52rem", letterSpacing: "0.22em", textTransform: "uppercase", color: COLORS.wheat, marginTop: 2 }}>Country Bakery & Bulk Foods</div>
          </button>
          <div className="hide-mobile" style={{ gap: "2.2rem", alignItems: "center" }}>
            {links.map(({ id, label }) => (
              <button key={id} onClick={() => go(id)} className={`nav-link ${page === id ? "active" : ""}`}>{label}</button>
            ))}
          </div>
          <button onClick={() => setOpen(!open)} className="show-mobile" style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.charcoal }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div className={`mobile-menu ${open ? "open" : ""}`} style={{ background: COLORS.ivory, borderTop: "1px solid rgba(196,169,106,0.2)" }}>
        {[{ id: "home", label: "Home" }, ...links].map(({ id, label }) => (
          <button key={id} onClick={() => go(id)} style={{ display: "flex", alignItems: "center", gap: "0.75rem", width: "100%", textAlign: "left", background: "none", border: "none", borderBottom: "1px solid rgba(196,169,106,0.15)", cursor: "pointer", padding: "0.85rem 2rem", fontFamily: "'Jost', sans-serif", color: COLORS.charcoal, fontSize: "0.8rem", letterSpacing: "0.08em" }}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Footer({ setPage }) {
  const go = (id) => { setPage(id); window.scrollTo(0, 0); };
  const links = [
    { id: "bakery", label: "Bakery" }, { id: "bulk", label: "Bulk Foods" },
    { id: "produce", label: "Produce" }, { id: "deli", label: "Deli" },
    { id: "about", label: "About" }, { id: "visit", label: "Visit" },
  ];
  return (
    <footer style={{ background: COLORS.forest, color: COLORS.ivory, padding: "5rem 2rem 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "3rem", marginBottom: "3.5rem" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.4rem" }}>Raber's</div>
            <div style={{ fontSize: "0.55rem", letterSpacing: "0.22em", textTransform: "uppercase", color: COLORS.wheat, marginBottom: "1.2rem" }}>Country Bakery & Bulk Foods</div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", lineHeight: 1.8, opacity: 0.75 }}>Fresh every morning. Honest prices. Old-fashioned care in the heart of Amish Country.</p>
          </div>
          <div>
            <div style={{ fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: COLORS.wheat, marginBottom: "1.2rem" }}>Pages</div>
            {links.map(({ id, label }) => (
              <button key={id} onClick={() => go(id)} style={{ display: "block", background: "none", border: "none", cursor: "pointer", color: "rgba(249,245,238,0.7)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", padding: "0.28rem 0", letterSpacing: "0.05em", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = COLORS.wheat}
                onMouseLeave={e => e.target.style.color = "rgba(249,245,238,0.7)"}>
                {label}
              </button>
            ))}
          </div>
          <div>
            <div style={{ fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: COLORS.wheat, marginBottom: "1.2rem" }}>Find Us</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", opacity: 0.82 }}>
              <div style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start" }}><MapPin size={14} color={COLORS.wheat} style={{ marginTop: 4, flexShrink: 0 }} /><span>12864 Millersburg Rd<br />Danville, Ohio 43014</span></div>
              <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}><Phone size={14} color={COLORS.wheat} /><span>740-504-7991</span></div>
              <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}><Clock size={14} color={COLORS.wheat} /><span>Opens at <strong>6:00 AM</strong></span></div>
              <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}><CreditCard size={14} color={COLORS.wheat} /><span style={{ opacity: 0.65 }}>Cash or check only</span></div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(196,169,106,0.2)", paddingTop: "1.5rem", textAlign: "center", fontSize: "0.6rem", letterSpacing: "0.12em", opacity: 0.45, textTransform: "uppercase" }}>
          © Raber's Country Bakery & Bulk Foods · Danville, Ohio · Amish Country
        </div>
      </div>
    </footer>
  );
}

// ── HOME PAGE ──
function HomePage({ setPage }) {
  const go = (id) => { setPage(id); window.scrollTo(0, 0); };
  const features = [
    { Icon: Cookie, label: "Fresh Baked Daily", title: "Still Warm From the Oven", body: "Hand-glazed donuts, homestyle pies, cream sticks, and pastries made the way they used to be. Generous portions. No shortcuts.", cta: "Visit the Bakery", target: "bakery" },
    { Icon: ShoppingCart, label: "Bulk Foods", title: "Fill Your Pantry the Country Way", body: "Flours, sugars, spices, candy, and pantry staples in bulk. The smart shopper's secret for large families, bakers, and holiday prep.", cta: "Browse Bulk Foods", target: "bulk" },
    { Icon: Sandwich, label: "Deli", title: "Quality Without the Markup", body: "Freshly sliced meats and quality cheeses at some of the best deli prices you'll find — anywhere. Real value. No big-city premium.", cta: "See the Deli", target: "deli" },
    { Icon: Apple, label: "Fresh Produce", title: "Farm-Fresh Every Visit", body: "Crisp apples, sweet pears, tomatoes, and seasonal fruits and vegetables. Simple. Fresh. Affordable. Worth the trip.", cta: "See Produce", target: "produce" },
  ];
  const testimonials = [
    { text: "A must-stop in Amish Country. Nothing else quite like it.", author: "Google Review" },
    { text: "Amazing bakery with the most reasonable prices I've seen.", author: "Verified Visitor" },
    { text: "Everyone is so nice and sweet. We make this a tradition every year.", author: "Repeat Customer" },
    { text: "Fantastic find. The caramel cream sticks alone are worth the drive.", author: "Ohio Traveler" },
  ];
  const pastryGrid = [
    { img: IMAGES.donuts, label: "Donuts" },
    { img: IMAGES.pie, label: "Homestyle Pies" },
    { img: IMAGES.croissant, label: "Pastries" },
    { img: IMAGES.cookies, label: "Cookies" },
    { img: IMAGES.cake, label: "Cakes" },
    { img: IMAGES.bakery2, label: "Fresh Daily" },
  ];
  return (
    <div className="page-content">
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 76 }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img src={IMAGES.hero} alt="Fresh baked goods" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(249,245,238,0.97) 0%, rgba(242,234,216,0.93) 45%, rgba(45,74,40,0.35) 100%)" }} />
        </div>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem", position: "relative", zIndex: 2, width: "100%" }}>
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
              <div style={{ width: 32, height: 1, background: COLORS.wheat }} />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1rem", color: COLORS.sageDark, letterSpacing: "0.06em" }}>Danville, Ohio · Heart of Amish Country</span>
            </div>
          </FadeIn>
          <FadeIn delay={120}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem, 7vw, 5.8rem)", fontWeight: 900, lineHeight: 1.04, color: COLORS.forest, maxWidth: 780 }}>
              Old-Fashioned Quality.<br />
              <em style={{ color: COLORS.barnRed }}>Fresh Every Morning.</em>
            </h1>
          </FadeIn>
          <FadeIn delay={260}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", lineHeight: 1.78, color: COLORS.charcoal, maxWidth: 520, marginTop: "1.5rem", opacity: 0.87 }}>
              From fresh pies and donuts to deli meats and farm produce — experience the best of Amish Country in one stop.
            </p>
          </FadeIn>
          <FadeIn delay={380}>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
              <button onClick={() => go("bakery")} className="btn-primary"><Cookie size={15} /> Explore Our Bakery</button>
              <button onClick={() => go("visit")} className="btn-secondary"><MapPin size={15} /> Plan Your Visit</button>
            </div>
          </FadeIn>
          <FadeIn delay={500}>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "2rem", flexWrap: "wrap" }}>
              <span className="badge"><Star size={11} /> 4.8-Star Rated</span>
              <span className="badge"><Home size={11} /> Family-Owned</span>
              <span className="badge"><Award size={11} /> Amish Country Favorite</span>
              <span className="badge"><CreditCard size={11} /> Cash or Check Only</span>
            </div>
            <p style={{ marginTop: "1.1rem", fontSize: "0.72rem", letterSpacing: "0.09em", color: COLORS.sageDark, display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <Clock size={13} color={COLORS.sageDark} /> Open at 6am — come early for the best selection.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* TAGLINE */}
      <div style={{ background: COLORS.forest, padding: "1.6rem 2rem", textAlign: "center" }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", color: COLORS.wheat, fontSize: "1.2rem", fontStyle: "italic", letterSpacing: "0.05em" }}>"Where quality still matters."</p>
      </div>

      {/* FEATURES */}
      <section style={{ background: COLORS.ivory, padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label" style={{ textAlign: "center" }}>What We Offer</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", textAlign: "center", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: COLORS.forest, marginTop: "0.5rem", marginBottom: "3.5rem" }}>One Stop. Everything Fresh.</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {features.map(({ Icon, label, title, body, cta, target }, i) => (
              <FadeIn key={title} delay={i * 90}>
                <div className="feature-card" style={{ padding: "2.5rem 2rem", height: "100%", display: "flex", flexDirection: "column" }}>
                  <div className="icon-wrap" style={{ marginBottom: "1.4rem" }}><Icon size={22} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                  <p className="section-label" style={{ textAlign: "left", marginBottom: "0.4rem" }}>{label}</p>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700, color: COLORS.forest, marginBottom: "0.9rem", lineHeight: 1.25 }}>{title}</h3>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", lineHeight: 1.78, opacity: 0.83, marginBottom: "1.5rem", flex: 1 }}>{body}</p>
                  <button onClick={() => go(target)} className="btn-secondary" style={{ fontSize: "0.62rem", padding: "10px 22px", alignSelf: "flex-start" }}>{cta} <ArrowRight size={13} /></button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PASTRY PHOTO GRID */}
      <section style={{ background: COLORS.cream, padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label" style={{ textAlign: "center" }}>Our Signature</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", textAlign: "center", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: COLORS.forest, margin: "0.6rem 0 0.75rem" }}>
              The Items People <em style={{ color: COLORS.barnRed }}>Drive For</em>
            </h2>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", textAlign: "center", fontSize: "1.15rem", maxWidth: 520, margin: "0 auto 3rem", lineHeight: 1.75, opacity: 0.8 }}>
              Made every morning, gone by afternoon. Come early — when they're gone, they're gone.
            </p>
          </FadeIn>
          <div className="pastry-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "260px 260px", gap: "12px" }}>
            {pastryGrid.map(({ img, label }, i) => (
              <FadeIn key={label} delay={i * 70} style={{ height: "100%", minHeight: 180 }}>
                <div className="img-card" style={{ height: "100%", minHeight: 180 }}>
                  <img src={img} alt={label} loading="lazy" />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(44,44,44,0.68))", padding: "1.5rem 1rem 0.85rem" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", color: COLORS.ivory, fontSize: "1.05rem", letterSpacing: "0.04em" }}>{label}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={400}>
            <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
              <button onClick={() => go("bakery")} className="btn-red"><Cookie size={15} /> See the Full Bakery</button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SPLIT STORY */}
      <section style={{ background: COLORS.ivory, padding: "6rem 2rem" }}>
        <div className="grid-2col" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <FadeIn>
            <div className="img-card" style={{ height: 480 }}>
              <img src={IMAGES.pastries} alt="Fresh pastries" />
            </div>
          </FadeIn>
          <FadeIn delay={180}>
            <p className="section-label">Made with Care</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: COLORS.forest, margin: "0.75rem 0 1.5rem", lineHeight: 1.18 }}>
              Baked the Way It<br /><em style={{ color: COLORS.barnRed }}>Used to Be</em>
            </h2>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", lineHeight: 1.82, opacity: 0.85, marginBottom: "1.2rem" }}>
              Our famous caramel iced cream sticks. The doughnut ends customers rave about. Homestyle pies that taste like they came from your grandmother's kitchen.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", lineHeight: 1.82, opacity: 0.85, marginBottom: "2rem" }}>
              Generous portions. No shortcuts. No preservatives. Just honest baking that starts before sunrise every single morning.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
              {["Hand-glazed every morning", "Generous fillings — always", "Made fresh, never frozen"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <CheckCircle size={16} color={COLORS.sageDark} />
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.82rem", color: COLORS.charcoal, letterSpacing: "0.05em" }}>{item}</span>
                </div>
              ))}
            </div>
            <button onClick={() => go("bakery")} className="btn-primary"><ArrowRight size={15} /> Explore the Bakery</button>
          </FadeIn>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: COLORS.forest, padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label" style={{ textAlign: "center", color: COLORS.wheat }}>What Visitors Say</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", textAlign: "center", fontSize: "clamp(1.8rem, 3.5vw, 2.7rem)", fontWeight: 700, color: COLORS.ivory, margin: "0.75rem 0 3rem" }}>A Hidden Gem Worth Sharing</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 90}>
                <div className="testimonial-bar">
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontStyle: "italic", lineHeight: 1.75, color: "rgba(249,245,238,0.88)", marginBottom: "0.75rem" }}>"{t.text}"</p>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.wheat }}>— {t.author}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section style={{ background: COLORS.barnRed, padding: "5.5rem 2rem", textAlign: "center" }}>
        <FadeIn>
          <p className="section-label" style={{ color: "rgba(249,245,238,0.65)" }}>Plan Your Visit</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: COLORS.ivory, margin: "0.75rem 0 1rem" }}>Make It Part of Your Tradition</h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", color: "rgba(249,245,238,0.82)", maxWidth: 460, margin: "0 auto 2.2rem", lineHeight: 1.75 }}>Once you stop in, it becomes part of every Amish Country trip.</p>
          <button onClick={() => go("visit")} className="btn-light"><Navigation size={14} /> Get Directions</button>
        </FadeIn>
      </section>
    </div>
  );
}

// ── BAKERY PAGE ──
function BakeryPage() {
  const items = [
    { Icon: Cookie, name: "Donuts", desc: "Hand-glazed and still warm. Made fresh every morning in flavors that change daily.", img: IMAGES.donuts },
    { Icon: Sparkles, name: "Caramel Cream Sticks", desc: "Our most talked-about item. Rich, generous, and worth every mile of the drive.", img: IMAGES.creamStick },
    { Icon: Layers, name: "Doughnut Ends", desc: "The hidden fan-favorite. Customers return again and again just for these.", img: IMAGES.bakery2 },
    { Icon: Cake, name: "Homestyle Pies", desc: "Baked with generous fillings and a golden crust. Comfort you can taste.", img: IMAGES.pie },
    { Icon: Gift, name: "Cakes & Pastries", desc: "From celebration cakes to delicate pastries — made the way it used to be.", img: IMAGES.cake },
    { Icon: Coffee, name: "Cookies", desc: "Soft, thick, and freshly baked. Simple pleasures done right.", img: IMAGES.cookies },
  ];
  return (
    <div className="page-content" style={{ paddingTop: 76 }}>
      <section style={{ position: "relative", height: 480, overflow: "hidden" }}>
        <img src={IMAGES.pastries} alt="Bakery" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(45,74,40,0.55) 0%, rgba(45,74,40,0.82) 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <FadeIn>
            <p className="section-label" style={{ color: COLORS.wheat, textAlign: "center" }}>Our Bakery</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: COLORS.ivory, textAlign: "center", margin: "0.75rem 0", lineHeight: 1.08 }}>
              Baked Fresh.<br /><em style={{ color: COLORS.wheat }}>Every Single Morning.</em>
            </h1>
          </FadeIn>
        </div>
      </section>
      <div style={{ background: COLORS.barnRed, padding: "1rem 2rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem" }}>
        <Clock size={16} color={COLORS.ivory} />
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: COLORS.ivory }}>Open at 6AM · Come Early — When They're Gone, They're Gone</span>
      </div>
      <section style={{ background: COLORS.ivory, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
            {items.map(({ Icon, name, desc, img }, i) => (
              <FadeIn key={name} delay={i * 80}>
                <div className="feature-card" style={{ overflow: "hidden" }}>
                  <div className="img-card" style={{ height: 200 }}>
                    <img src={img} alt={name} loading="lazy" />
                  </div>
                  <div style={{ padding: "1.8rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                      <div className="icon-wrap" style={{ width: 40, height: 40 }}><Icon size={18} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: COLORS.forest }}>{name}</h3>
                    </div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", lineHeight: 1.75, opacity: 0.8 }}>{desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <div style={{ background: COLORS.forest, padding: "4rem 2rem", textAlign: "center" }}>
        <FadeIn>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, color: COLORS.ivory, marginBottom: "0.5rem" }}>Made the Way It Used to Be.</h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: COLORS.wheat, fontSize: "1.1rem", fontStyle: "italic" }}>Open at 6:00 AM · 12864 Millersburg Rd, Danville, Ohio</p>
        </FadeIn>
      </div>
    </div>
  );
}

// ── BULK FOODS PAGE ──
function BulkPage() {
  const sections = [
    { Icon: Wheat, title: "Baking Essentials", items: ["All-Purpose Flour", "Bread Flour", "Cake Flour", "Baking Soda & Powder", "Cornstarch", "Cocoa Powder", "Vanilla & Extracts"] },
    { Icon: ShoppingBasket, title: "Pantry Staples", items: ["White & Brown Sugar", "Powdered Sugar", "Dried Beans & Lentils", "Rice & Grains", "Oats & Cereals", "Salt, Pepper & Spices", "Cooking Oils"] },
    { Icon: Package, title: "Candy & Snacks", items: ["Hard Candy", "Gummies & Chocolates", "Nuts & Trail Mix", "Dried Fruits", "Crackers & Pretzels", "Popcorn", "Seasonal Treats"] },
    { Icon: Gift, title: "Seasonal Stock-Up", items: ["Holiday Baking Mixes", "Specialty Spice Blends", "Gift Candy Assortments", "Seasonal Flours", "Decorating Sugars", "Specialty Items", "While Supplies Last"] },
  ];
  return (
    <div className="page-content" style={{ paddingTop: 76 }}>
      <section style={{ position: "relative", height: 420, overflow: "hidden" }}>
        <img src={IMAGES.bulk} alt="Bulk foods" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(45,74,40,0.8)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <FadeIn>
            <p className="section-label" style={{ color: "rgba(196,169,106,0.85)", textAlign: "center" }}>Bulk Foods</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: COLORS.ivory, textAlign: "center", margin: "0.6rem 0", lineHeight: 1.08 }}>
              Fill Your Pantry<br /><em style={{ color: COLORS.wheat }}>The Country Way.</em>
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "rgba(249,245,238,0.8)", textAlign: "center", maxWidth: 480, marginTop: "0.75rem" }}>The smart shopper's secret for large families, bakers, and holiday prep.</p>
          </FadeIn>
        </div>
      </section>
      <section style={{ background: COLORS.ivory, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {sections.map(({ Icon, title, items }, i) => (
              <FadeIn key={title} delay={i * 90}>
                <div style={{ background: COLORS.cream, border: "1px solid rgba(196,169,106,0.3)", padding: "2.5rem 2rem", height: "100%" }}>
                  <div className="icon-wrap" style={{ marginBottom: "1.2rem" }}><Icon size={22} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: COLORS.forest, marginBottom: "1.2rem" }}>{title}</h3>
                  {items.map(item => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.38rem 0", borderBottom: "1px solid rgba(196,169,106,0.18)" }}>
                      <CheckCircle size={13} color={COLORS.wheat} strokeWidth={2} />
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.98rem", color: COLORS.charcoal }}>{item}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ── PRODUCE PAGE ──
function ProducePage() {
  const items = [
    { Icon: Apple, name: "Apples" }, { Icon: Leaf, name: "Pears" }, { Icon: Sun, name: "Watermelon" },
    { Icon: Sparkles, name: "Tomatoes" }, { Icon: Wheat, name: "Sweet Corn" }, { Icon: Leaf, name: "Vegetables" },
    { Icon: Heart, name: "Peaches" }, { Icon: Gift, name: "Berries" },
  ];
  return (
    <div className="page-content" style={{ paddingTop: 76 }}>
      <section style={{ position: "relative", height: 420, overflow: "hidden" }}>
        <img src={IMAGES.produce} alt="Fresh produce" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(74,103,65,0.6) 0%, rgba(74,103,65,0.82) 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <FadeIn>
            <p className="section-label" style={{ color: COLORS.wheat, textAlign: "center" }}>Fresh Produce</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: COLORS.ivory, textAlign: "center", margin: "0.6rem 0", lineHeight: 1.08 }}>
              Farm-Fresh Quality.<br /><em style={{ color: COLORS.wheat }}>Every Season.</em>
            </h1>
          </FadeIn>
        </div>
      </section>
      <section style={{ background: COLORS.ivory, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "3rem" }}>
            {items.map(({ Icon, name }) => (
              <FadeIn key={name}>
                <div className="feature-card" style={{ padding: "1.5rem", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
                  <div className="icon-wrap"><Icon size={20} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", color: COLORS.forest }}>{name}</span>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={200}>
            <div style={{ background: COLORS.sageDark, padding: "2.5rem 2rem", textAlign: "center" }}>
              <Leaf size={24} color={COLORS.wheat} style={{ marginBottom: "0.75rem" }} />
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontStyle: "italic", color: COLORS.ivory, lineHeight: 1.75 }}>
                "Selection varies seasonally — stop in to see what's fresh."
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ── DELI PAGE ──
function DeliPage() {
  const items = [
    { Icon: Sandwich, title: "Deli Meats", desc: "Freshly sliced to order. Turkey, ham, roast beef, salami, and more — priced far below chain grocery stores." },
    { Icon: Layers, title: "Quality Cheeses", desc: "Sharp cheddar, provolone, Swiss, and seasonal varieties. Sliced fresh and priced at honest bulk rates." },
    { Icon: DollarSign, title: "Unbeatable Value", desc: "No big-city markup. No middlemen. Real quality at the kind of prices that keep customers coming back." },
    { Icon: Users, title: "Friendly Service", desc: "Tell us what you need and we'll take care of you. Ask what's fresh today — we're always happy to help." },
  ];
  return (
    <div className="page-content" style={{ paddingTop: 76 }}>
      <section style={{ position: "relative", height: 420, overflow: "hidden" }}>
        <img src={IMAGES.deli} alt="Deli" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 50%" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(44,44,44,0.75)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <FadeIn>
            <p className="section-label" style={{ color: COLORS.wheat, textAlign: "center" }}>Our Deli</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: COLORS.ivory, textAlign: "center", margin: "0.6rem 0", lineHeight: 1.08 }}>
              Fresh Sliced Daily.<br /><em style={{ color: COLORS.wheat }}>Priced Honestly.</em>
            </h1>
          </FadeIn>
        </div>
      </section>
      <section style={{ background: COLORS.ivory, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
            {items.map(({ Icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 90}>
                <div className="feature-card" style={{ padding: "2.5rem 2rem" }}>
                  <div className="icon-wrap" style={{ marginBottom: "1.2rem" }}><Icon size={22} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: COLORS.forest, marginBottom: "0.75rem" }}>{title}</h3>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", lineHeight: 1.78, opacity: 0.82 }}>{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={350}>
            <div style={{ background: COLORS.barnRed, padding: "2.5rem 2rem", textAlign: "center", marginTop: "3rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem" }}>
              <Sandwich size={20} color={COLORS.ivory} />
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: COLORS.ivory }}>Ask Us What's Fresh Today.</h2>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ── ABOUT PAGE ──
function AboutPage() {
  const reasons = [
    { Icon: Award, title: "Consistent Quality", desc: "Every item made fresh, every day, without compromise." },
    { Icon: DollarSign, title: "Fair Prices", desc: "Honest pricing that respects your family and your budget." },
    { Icon: Heart, title: "Warm Service", desc: "Friendly faces who genuinely care about your experience." },
    { Icon: Sun, title: "Fresh Every Day", desc: "Open at 6am. Made fresh every morning. No day-old shortcuts." },
  ];
  return (
    <div className="page-content" style={{ paddingTop: 76 }}>
      <section style={{ background: COLORS.cream, padding: "6rem 2rem" }}>
        <div className="grid-2col" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <FadeIn>
            <div className="img-card" style={{ height: 460 }}>
              <img src={IMAGES.bakery2} alt="Bakery" />
            </div>
          </FadeIn>
          <FadeIn delay={180}>
            <p className="section-label">Our Story</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: COLORS.forest, margin: "0.75rem 0 1.5rem", lineHeight: 1.1 }}>
              Rooted in Amish Country.<br /><em style={{ color: COLORS.barnRed }}>Built on Honest Work.</em>
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", lineHeight: 1.85, opacity: 0.85, marginBottom: "1.2rem" }}>
              Raber's Country Bakery & Bulk Foods was built on a simple idea: give people real food at fair prices with a warm smile. A family operation rooted in the heart of Amish Country.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", lineHeight: 1.85, opacity: 0.85 }}>
              We don't cut corners. We don't chase trends. We show up at dawn, bake what's fresh, and serve our neighbors and visitors the same way we always have — with generosity and care.
            </p>
          </FadeIn>
        </div>
      </section>
      <section style={{ background: COLORS.ivory, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label" style={{ textAlign: "center" }}>Why People Keep Coming Back</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", textAlign: "center", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: COLORS.forest, margin: "0.75rem 0 3rem" }}>Four Simple Reasons</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {reasons.map(({ Icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 90}>
                <div style={{ background: COLORS.cream, border: "1px solid rgba(196,169,106,0.3)", padding: "2.5rem 2rem", textAlign: "center" }}>
                  <div className="icon-wrap" style={{ margin: "0 auto 1.2rem" }}><Icon size={22} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: COLORS.forest, marginBottom: "0.65rem" }}>{title}</h3>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", lineHeight: 1.72, opacity: 0.8 }}>{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <div style={{ background: COLORS.forest, padding: "5rem 2rem", textAlign: "center" }}>
        <FadeIn>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, color: COLORS.ivory, fontStyle: "italic", maxWidth: 700, margin: "0 auto" }}>
            "Once you stop in, it becomes part of your tradition."
          </h2>
        </FadeIn>
      </div>
    </div>
  );
}

// ── VISIT PAGE ──
function VisitPage() {
  const tips = [
    { Icon: Sun, tip: "Come early", detail: "Selection is best right when we open at 6am. Popular items like cream sticks and doughnut ends sell out fast." },
    { Icon: Package, tip: "Bring a cooler", detail: "If you're traveling, a cooler keeps your deli meats, cheeses, and produce fresh for the drive home." },
    { Icon: Navigation, tip: "Make it a day trip", detail: "We're right in the heart of Amish Country. Plan a route and make Raber's your first stop." },
    { Icon: CreditCard, tip: "Cash or check only", detail: "We don't accept cards. Come prepared and you'll leave very happy." },
  ];
  return (
    <div className="page-content" style={{ paddingTop: 76 }}>
      <section style={{ background: COLORS.cream, padding: "5rem 2rem 4rem", textAlign: "center" }}>
        <FadeIn>
          <p className="section-label">Find Us</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: COLORS.forest, margin: "0.75rem 0 1rem", lineHeight: 1.08 }}>Plan Your Stop Today</h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", opacity: 0.82, maxWidth: 460, margin: "0 auto" }}>A destination worth planning around. Come early, bring a cooler, and make a morning of it.</p>
        </FadeIn>
      </section>
      <section style={{ background: COLORS.ivory, padding: "5rem 2rem" }}>
        <div className="grid-2col" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
          <FadeIn>
            <p className="section-label" style={{ marginBottom: "0.75rem" }}>Location & Hours</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: COLORS.forest, marginBottom: "1.75rem" }}>Raber's Country Bakery</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div className="icon-wrap" style={{ width: 42, height: 42, flexShrink: 0 }}><MapPin size={18} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", lineHeight: 1.7, marginTop: 6 }}>12864 Millersburg Rd<br />Danville, Ohio 43014</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="icon-wrap" style={{ width: 42, height: 42, flexShrink: 0 }}><Phone size={18} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>740-504-7991</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="icon-wrap" style={{ width: 42, height: 42, flexShrink: 0 }}><Clock size={18} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>Opens at <strong>6:00 AM</strong></span>
              </div>
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", background: COLORS.barnRed, padding: "0.9rem 1.4rem", marginTop: "1.75rem" }}>
              <CreditCard size={16} color={COLORS.ivory} />
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.ivory }}>Cash or Check Only</span>
            </div>
            <div style={{ marginTop: "1.75rem" }}>
              <a href="https://maps.google.com/?q=12864+Millersburg+Rd,+Danville,+Ohio+43014" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: "none" }}>
                <Navigation size={15} /> Open in Google Maps
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div style={{ background: COLORS.cream, border: "1px solid rgba(196,169,106,0.3)", padding: "2.5rem" }}>
              <p className="section-label" style={{ marginBottom: "1.4rem" }}>Tips for Your Visit</p>
              {tips.map(({ Icon, tip, detail }) => (
                <div key={tip} style={{ display: "flex", gap: "1rem", marginBottom: "1.6rem", alignItems: "flex-start" }}>
                  <div className="icon-wrap" style={{ width: 40, height: 40, flexShrink: 0 }}><Icon size={17} color={COLORS.sageDark} strokeWidth={1.5} /></div>
                  <div>
                    <strong style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: COLORS.forest }}>{tip}</strong>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.97rem", lineHeight: 1.68, opacity: 0.8, marginTop: "0.15rem" }}>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
      <div style={{ background: COLORS.sageDark, padding: "4rem 2rem", textAlign: "center" }}>
        <FadeIn>
          <MapPin size={28} color={COLORS.wheat} style={{ marginBottom: "1rem" }} />
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: COLORS.ivory, marginBottom: "0.5rem" }}>In the Heart of Amish Country</h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(249,245,238,0.78)", fontSize: "1.1rem" }}>Danville, Ohio · Knox County · A destination worth the drive</p>
        </FadeIn>
      </div>
    </div>
  );
}

// ── APP ──
export default function App() {
  const [page, setPage] = useState("home");
  const pages = {
    home: <HomePage setPage={setPage} />,
    bakery: <BakeryPage />,
    bulk: <BulkPage />,
    produce: <ProducePage />,
    deli: <DeliPage />,
    about: <AboutPage />,
    visit: <VisitPage />,
  };
  return (
    <>
      <style>{globalStyle}</style>
      <div style={{ minHeight: "100vh", background: COLORS.ivory }}>
        <Nav page={page} setPage={setPage} />
        <main>{pages[page] || pages.home}</main>
        <Footer setPage={setPage} />
      </div>
    </>
  );
}