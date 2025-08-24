import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Search,
  Filter,
  X,
  Plus,
  Minus,
  Check,
  CreditCard,
  Menu,
  Sparkles,
  HelpCircle,
} from "lucide-react";

// ===== Mahir's STORE — Single-file React App =====
// Tech: React + Tailwind + Framer Motion + Lucide icons (no canvas)
// Style: Dark, neon accents, glassmorphism, subtle 3D (CSS transforms + perspective)
// Features: Product grid, search + filter, 3D tilt cards, cart drawer, checkout modal, quick-help chatbot stub.
// Notes: All data is local. Replace PRODUCTS with your backend later.

const PRODUCTS = [
  {
    id: "p1",
    name: "Neon Headphones",
    price: 59.99,
    category: "Audio",
    color: "Cyan",
    badge: "Hot",
    image: SvgNeonHeadphones,
  },
  {
    id: "p2",
    name: "Quantum Mouse",
    price: 39.99,
    category: "Accessories",
    color: "Purple",
    badge: "New",
    image: SvgQuantumMouse,
  },
  {
    id: "p3",
    name: "Holo Keyboard",
    price: 89.0,
    category: "Accessories",
    color: "Blue",
    badge: "-15%",
    image: SvgHoloKeyboard,
  },
  {
    id: "p4",
    name: "Aurora Speaker",
    price: 129.0,
    category: "Audio",
    color: "Pink",
    badge: "Pro",
    image: SvgAuroraSpeaker,
  },
  {
    id: "p5",
    name: "Flux Smartwatch",
    price: 149.0,
    category: "Wearables",
    color: "Green",
    badge: "Deal",
    image: SvgFluxWatch,
  },
  {
    id: "p6",
    name: "Glide Drone Mini",
    price: 199.0,
    category: "Drones",
    color: "Teal",
    badge: "Best",
    image: SvgGlideDrone,
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

function formatPrice(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

function useCart() {
  const [items, setItems] = useState([]); // {id, name, price, qty}

  const add = (product, qty = 1) => {
    setItems(prev => {
      const i = prev.findIndex(x => x.id === product.id);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + qty };
        return copy;
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty }];
    });
  };
  const inc = id => setItems(prev => prev.map(x => (x.id === id ? { ...x, qty: x.qty + 1 } : x)));
  const dec = id =>
    setItems(prev =>
      prev
        .map(x => (x.id === id ? { ...x, qty: Math.max(0, x.qty - 1) } : x))
        .filter(x => x.qty > 0)
    );
  const remove = id => setItems(prev => prev.filter(x => x.id !== id));
  const clear = () => setItems([]);

  const total = useMemo(() => items.reduce((s, x) => s + x.price * x.qty, 0), [items]);
  const count = useMemo(() => items.reduce((s, x) => s + x.qty, 0), [items]);

  return { items, add, inc, dec, remove, clear, total, count };
}

function TiltCard({ children, className = "" }) {
  return (
    <motion.div
      className={`relative rounded-2xl p-0.5 bg-gradient-to-br from-cyan-500/40 via-purple-500/30 to-fuchsia-500/30 shadow-[0_8px_40px_-12px_rgba(56,189,248,0.35)] ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="rounded-2xl bg-zinc-900/70 backdrop-blur-xl"
        whileHover={{ rotateX: -4, rotateY: 6 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
      >
        {children}
      </motion.div>
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10" />
    </motion.div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <TiltCard>
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/80">{product.badge}</span>
          <span className="text-[10px] uppercase tracking-widest text-white/40">{product.category}</span>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-blue-500/10 blur-2xl rounded-3xl" />
          <div className="relative mx-auto w-full aspect-[4/3] flex items-center justify-center">
            <product.image />
          </div>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white">{product.name}</h3>
            <p className="text-sm text-white/60">Color: {product.color}</p>
          </div>
          <div className="text-right">
            <p className="text-lg sm:text-xl font-bold text-white">{formatPrice(product.price)}</p>
          </div>
        </div>
        <button
          onClick={() => onAdd(product)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-zinc-950 font-semibold shadow-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          <Plus className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </TiltCard>
  );
}

function CartDrawer({ open, onClose, cart }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="fixed top-0 right-0 h-full w-[92vw] sm:w-[420px] bg-zinc-950/95 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 flex flex-col"
        >
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2"><ShoppingCart className="w-5 h-5"/> Cart ({cart.count})</h3>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10"><X className="w-5 h-5 text-white/70"/></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
            {cart.items.length === 0 ? (
              <p className="text-white/60">Your cart is empty.</p>
            ) : (
              cart.items.map(item => (
                <div key={item.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5">
                  <div>
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-white/60 text-sm">{formatPrice(item.price)} • Qty {item.qty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => cart.dec(item.id)} className="p-2 rounded-lg hover:bg-white/10"><Minus className="w-4 h-4"/></button>
                    <button onClick={() => cart.inc(item.id)} className="p-2 rounded-lg hover:bg-white/10"><Plus className="w-4 h-4"/></button>
                    <button onClick={() => cart.remove(item.id)} className="p-2 rounded-lg hover:bg-white/10"><X className="w-4 h-4"/></button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Subtotal</span>
              <span className="text-white font-semibold">{formatPrice(cart.total)}</span>
            </div>
            <CheckoutButton disabled={cart.items.length === 0} amount={cart.total} onSuccess={() => { cart.clear(); onClose(); }} />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function CheckoutButton({ amount, onSuccess, disabled }) {
  const [open, setOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  return (
    <>
      <button
        disabled={disabled}
        onClick={() => setOpen(true)}
        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold shadow-lg ${
          disabled
            ? "bg-white/10 text-white/40 cursor-not-allowed"
            : "bg-gradient-to-r from-emerald-400 to-cyan-500 text-zinc-950 hover:opacity-95"
        }`}
      >
        <CreditCard className="w-5 h-5"/> Checkout
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="w-[92vw] max-w-md rounded-2xl bg-zinc-900 border border-white/10 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white text-lg font-semibold flex items-center gap-2"><CreditCard className="w-5 h-5"/> Secure Checkout</h4>
                <button onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-white/10"><X className="w-5 h-5 text-white/70"/></button>
              </div>
              <div className="space-y-3 text-sm">
                <label className="block">
                  <span className="text-white/70">Cardholder Name</span>
                  <input className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-400" placeholder="Mahir"/>
                </label>
                <label className="block">
                  <span className="text-white/70">Card Number</span>
                  <input className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white placeholder-white/30" placeholder="4242 4242 4242 4242"/>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-white/70">Expiry</span>
                    <input className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white placeholder-white/30" placeholder="MM/YY"/>
                  </label>
                  <label className="block">
                    <span className="text-white/70">CVC</span>
                    <input className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white placeholder-white/30" placeholder="123"/>
                  </label>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-white/80">Total</span>
                <span className="text-white text-xl font-bold">{formatPrice(amount)}</span>
              </div>
              <button
                onClick={async () => {
                  setProcessing(true);
                  await new Promise(r => setTimeout(r, 900));
                  setProcessing(false);
                  setOpen(false);
                  onSuccess?.();
                }}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-zinc-950 font-semibold shadow-lg hover:opacity-95"
              >
                {processing ? "Processing…" : (<><Check className="w-5 h-5"/> Pay Now</>)}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function QuickHelpBot() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I’m MAHIR Assist. Search products, ask prices, or request help." },
  ]);

  const onSend = () => {
    if (!value.trim()) return;
    const text = value.trim();
    setMessages(m => [...m, { role: "user", text }]);
    // Tiny hardcoded replies for demo—replace with your backend later
    const reply =
      /price|cost|tk|usd|bdt/i.test(text)
        ? "You can see prices on each card. Add to cart and go to Checkout to see total."
        : /ship|delivery|where|address/i.test(text)
        ? "We currently ship worldwide. Enter address at checkout."
        : /warranty|return/i.test(text)
        ? "30-day return policy. 1-year warranty on electronics."
        : "I can search categories: Audio, Accessories, Wearables, Drones. Try: ‘show Audio’.";
    setTimeout(() => setMessages(m => [...m, { role: "bot", text: reply }]), 400);
    setValue("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-zinc-950 font-semibold shadow-2xl"
      >
        <HelpCircle className="w-5 h-5"/> Ask MAHIR
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 right-5 z-40 w-[92vw] sm:w-[360px] rounded-2xl bg-zinc-900/95 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="p-3 border-b border-white/10 flex items-center gap-2 text-white/80"><Sparkles className="w-4 h-4"/> MAHIR Assist</div>
            <div className="max-h-64 overflow-y-auto p-3 space-y-2">
              {messages.map((m, i) => (
                <div key={i} className={`text-sm ${m.role === "bot" ? "text-white/80" : "text-white"}`}>
                  <span className={`px-3 py-2 rounded-2xl inline-block ${m.role === "bot" ? "bg-white/5" : "bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20"}`}>{m.text}</span>
                </div>
              ))}
            </div>
            <div className="p-3 flex items-center gap-2">
              <input
                value={value}
                onChange={e => setValue(e.target.value)}
                onKeyDown={e => e.key === "Enter" && onSend()}
                placeholder="Ask something…"
                className="flex-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white placeholder-white/40 focus:outline-none"
              />
              <button onClick={onSend} className="px-3 py-2 rounded-xl bg-white/10 text-white hover:bg-white/15">Send</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function MahirsStore() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useCart();

  const filtered = useMemo(() =>
    PRODUCTS.filter(p =>
      (cat === "All" || p.category === cat) &&
      (q.trim() === "" || p.name.toLowerCase().includes(q.toLowerCase()))
    ), [q, cat]
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Glow background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-72 w-72 bg-cyan-500/20 blur-[120px] rounded-full"/>
        <div className="absolute bottom-0 right-0 h-96 w-96 bg-fuchsia-500/10 blur-[140px] rounded-full"/>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-zinc-950/60 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
          <button className="p-2 rounded-xl bg-white/5 border border-white/10"><Menu className="w-5 h-5"/></button>
          <div className="font-extrabold text-lg sm:text-xl tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">Mahir's STORE</span>
          </div>
          <div className="ml-auto flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search products…"
                className="w-full sm:w-72 pl-9 pr-3 py-2 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/50"/>
            </div>
            <div className="relative">
              <select
                value={cat}
                onChange={e => setCat(e.target.value)}
                className="appearance-none pl-9 pr-8 py-2 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none"
              >
                {CATEGORIES.map(c => <option key={c} value={c} className="bg-zinc-900">{c}</option>)}
              </select>
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/50"/>
            </div>
            <button onClick={() => setCartOpen(true)} className="relative p-2 rounded-xl bg-white/5 border border-white/10">
              <ShoppingCart className="w-5 h-5"/>
              {cart.count > 0 && (
                <span className="absolute -top-2 -right-2 text-[10px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-zinc-950 font-bold shadow">{cart.count}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Futuristic gadgets with a <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">3D touch</span>
            </h1>
            <p className="mt-3 text-white/70 max-w-prose">Explore premium, hand‑picked tech accessories. Smooth 3D card tilt, neon vibes, and a lightning-fast UI. Add to cart and checkout in seconds.</p>
            <div className="mt-6 flex gap-3">
              <a href="#shop" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-zinc-950 font-semibold shadow-lg">Shop Now</a>
              <a href="#about" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10">Learn More</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-cyan-500/20 via-purple-500/10 to-blue-500/10 blur-3xl rounded-3xl" />
            <div className="relative h-64 sm:h-80 md:h-96 perspective-1000">
              {/* CSS 3D showcase */}
              <div className="absolute inset-0 [transform-style:preserve-3d] animate-[spin_18s_linear_infinite]">
                <Card3D label="Audio" className="left-1/2 -translate-x-1/2 -z-10" angle={0} />
                <Card3D label="Accessories" className="left-1/2 -translate-x-1/2" angle={120} />
                <Card3D label="Wearables" className="left-1/2 -translate-x-1/2 z-10" angle={240} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="mx-auto max-w-7xl px-4 pb-20">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Products</h2>
            <p className="text-white/60">High quality picks for Mahir's STORE</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onAdd={cart.add} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-white/60">No products match your search.</div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-white/10 py-8">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50">© {new Date().getFullYear()} Mahir's STORE • Built with ❤️</p>
          <p className="text-white/40 text-sm">Demo UI — replace with your backend & payment gateway.</p>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
      <QuickHelpBot />
    </div>
  );
}

function Card3D({ label, className = "", angle = 0 }) {
  // A floating 3D card using only CSS transforms (no canvas)
  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 w-64 sm:w-72 h-40 sm:h-48 ${className}`}
      style={{ transform: `rotateY(${angle}deg) translateZ(180px)` }}
    >
      <div className="relative h-full rounded-3xl p-0.5 bg-gradient-to-br from-cyan-500/40 via-purple-500/30 to-fuchsia-500/30">
        <div className="absolute -inset-6 bg-gradient-to-tr from-cyan-500/15 to-fuchsia-500/15 blur-2xl rounded-3xl" />
        <div className="relative h-full rounded-3xl bg-zinc-900/70 backdrop-blur-xl border border-white/10 flex items-center justify-center">
          <span className="text-white/80 font-semibold tracking-wide">{label}</span>
        </div>
      </div>
    </div>
  );
}

// ===== Inline SVGs (no external images) =====
function SvgNeonHeadphones() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee"/>
          <stop offset="100%" stopColor="#a21caf"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#g1)" strokeWidth="6" strokeLinecap="round">
        <path d="M30 90a70 70 0 01140 0" opacity=".7"/>
        <rect x="25" y="85" width="30" height="40" rx="8" opacity=".9"/>
        <rect x="145" y="85" width="30" height="40" rx="8" opacity=".9"/>
        <path d="M55 90h90" opacity=".6"/>
      </g>
    </svg>
  );
}

function SvgQuantumMouse() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa"/>
          <stop offset="100%" stopColor="#f472b6"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#g2)" strokeWidth="6" strokeLinecap="round">
        <path d="M100 20c30 0 50 20 50 50s-20 60-50 60-50-30-50-60 20-50 50-50z" opacity=".8"/>
        <path d="M100 20v40" opacity=".6"/>
      </g>
    </svg>
  );
}

function SvgHoloKeyboard() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399"/>
          <stop offset="100%" stopColor="#22d3ee"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#g3)" strokeWidth="6" strokeLinecap="round">
        <rect x="20" y="40" width="160" height="70" rx="12" opacity=".8"/>
        {Array.from({ length: 5 * 10 }).map((_, i) => {
          const col = i % 10; const row = Math.floor(i / 10);
          return <rect key={i} x={28 + col * 15} y={48 + row * 12} width="10" height="8" rx="2" opacity=".7"/>;
        })}
      </g>
    </svg>
  );
}

function SvgAuroraSpeaker() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id="g4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa"/>
          <stop offset="100%" stopColor="#22d3ee"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#g4)" strokeWidth="6" strokeLinecap="round">
        <rect x="55" y="30" width="90" height="90" rx="14" opacity=".85"/>
        <circle cx="100" cy="75" r="24" opacity=".9"/>
        <circle cx="100" cy="75" r="10" opacity=".7"/>
      </g>
    </svg>
  );
}

function SvgFluxWatch() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id="g5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee"/>
          <stop offset="100%" stopColor="#06b6d4"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#g5)" strokeWidth="6" strokeLinecap="round">
        <rect x="75" y="35" width="50" height="80" rx="12" opacity=".85"/>
        <rect x="92" y="15" width="16" height="20" rx="4" opacity=".6"/>
        <rect x="92" y="115" width="16" height="20" rx="4" opacity=".6"/>
        <circle cx="100" cy="75" r="18" opacity=".9"/>
      </g>
    </svg>
  );
}

function SvgGlideDrone() {
  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id="g6" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#06b6d4"/>
          <stop offset="100%" stopColor="#a21caf"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#g6)" strokeWidth="6" strokeLinecap="round">
        <circle cx="40" cy="35" r="20" opacity=".9"/>
        <circle cx="160" cy="35" r="20" opacity=".9"/>
        <circle cx="40" cy="115" r="20" opacity=".9"/>
        <circle cx="160" cy="115" r="20" opacity=".9"/>
        <rect x="90" y="60" width="20" height="30" rx="4" opacity=".8"/>
        <path d="M40 35L100 75L160 35M40 115L100 75L160 115" opacity=".6"/>
      </g>
    </svg>
  );
}
