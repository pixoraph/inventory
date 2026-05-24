import { useState, useMemo, useEffect, useCallback } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, onSnapshot, addDoc, deleteDoc, doc, query, orderBy } from "firebase/firestore";

// ─── Firebase Setup ───────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyDmCYqDkoKkCgTYXzT6mCRvhbk3DTTjtpI",
  authDomain: "inventory-288f5.firebaseapp.com",
  projectId: "inventory-288f5",
  storageBucket: "inventory-288f5.firebasestorage.app",
  messagingSenderId: "697331249253",
  appId: "1:697331249253:web:5cd6423735b74ed927168c",
  measurementId: "G-KDKTG1DWY7"
};
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

// ─── Firestore hooks ──────────────────────────────────────────────────────────
function useCollection(collectionName, orderByField = null) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const ref = collection(db, collectionName);
    const q = orderByField ? query(ref, orderBy(orderByField)) : ref;
    const unsub = onSnapshot(q, (snap) => {
      setData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, [collectionName, orderByField]);
  return { data, loading };
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    dashboard: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
    inventory: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />,
    stockin: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />,
    stockout: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />,
    movements: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />,
    suppliers: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
    sun: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />,
    moon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />,
    menu: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />,
    close: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />,
    collapse: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />,
    expand: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 5l7 7-7 7M5 5l7 7-7 7" />,
    print: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />,
    plus: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />,
    trash: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />,
    warning: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />,
    check: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />,
    search: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
    email: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
    phone: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />,
    person: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
    arrowup: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />,
    arrowdown: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />,
    box: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      {icons[name]}
    </svg>
  );
};

// ─── Breakpoint hook ──────────────────────────────────────────────────────────
function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return { isMobile: w < 640, isTablet: w < 1024, width: w };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const genId = () => Math.random().toString(36).slice(2, 9);
const today = () => new Date().toISOString().slice(0, 10);
const fmt = (n) => `₱${Number(n).toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
const fmtDateShort = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-PH", { month: "short", day: "numeric" });

function computeStock(productId, movements) {
  return movements.reduce((acc, m) => {
    if (m.productId !== productId) return acc;
    return m.type === "IN" ? acc + m.qty : acc - m.qty;
  }, 0);
}

function printReceipt(movement, type) {
  const w = window.open("", "_blank", "width=700,height=600");
  const isIn = type === "IN";
  w.document.write(`<html><head><title>${isIn ? "Stock In" : "Stock Out"} Receipt</title>
    <style>body{font-family:'Courier New',monospace;margin:40px;color:#111}h1{font-size:22px;border-bottom:2px solid #111;padding-bottom:8px}
    .badge{display:inline-block;padding:3px 12px;border-radius:4px;font-size:13px;font-weight:700;background:${isIn ? "#d1fae5" : "#fee2e2"};color:${isIn ? "#065f46" : "#991b1b"}}
    table{width:100%;border-collapse:collapse;margin-top:20px}td{padding:8px 4px;border-bottom:1px solid #eee;font-size:14px}
    td:first-child{font-weight:600;width:40%;color:#555}.total{font-size:18px;font-weight:700;margin-top:20px;text-align:right}
    .footer{margin-top:40px;font-size:12px;color:#999;text-align:center}</style></head><body>
    <h1>WAREHOUSE MANAGEMENT SYSTEM</h1><span class="badge">${isIn ? "STOCK IN" : "STOCK OUT"}</span>
    <table>
      <tr><td>Reference No.</td><td>${movement.ref}</td></tr>
      <tr><td>Date</td><td>${fmtDate(movement.date)}</td></tr>
      <tr><td>Product</td><td>${movement.productName}</td></tr>
      ${isIn ? `<tr><td>Supplier</td><td>${movement.supplierName}</td></tr>` : ""}
      <tr><td>Quantity</td><td>${movement.qty.toLocaleString()}</td></tr>
      <tr><td>Unit Price</td><td>${fmt(movement.price)}</td></tr>
      <tr><td>Notes</td><td>${movement.notes || "—"}</td></tr>
    </table>
    <div class="total">Total Value: ${fmt(movement.qty * movement.price)}</div>
    <div class="footer">Printed on ${new Date().toLocaleString("en-PH")} · WMS v1.0</div>
    <script>window.onload=()=>{window.print();}<\/script></body></html>`);
  w.document.close();
}

// ─── Shared table styles ──────────────────────────────────────────────────────
// All headers and cells aligned LEFT, no padding tricks, consistent
const THS = {
  padding: "11px 16px",
  textAlign: "left",
  fontSize: 11,
  fontWeight: 700,
  color: "var(--muted)",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  whiteSpace: "nowrap",
  verticalAlign: "middle",
};
const TDS = {
  padding: "11px 16px",
  fontSize: 13,
  color: "var(--fg)",
  verticalAlign: "middle",
  textAlign: "left",
};
// Right-aligned variant for numeric columns
const THS_R = { ...THS, textAlign: "right" };
const TDS_R = { ...TDS, textAlign: "right" };

// ─── UI Primitives ────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "24px", width: "min(96vw,480px)", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "var(--fg)" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: 4, display: "flex", alignItems: "center" }}>
            <Icon name="close" size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ConfirmModal({ title, message, confirmLabel = "Confirm", confirmVariant = "danger", onConfirm, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "28px 28px 24px", width: "min(96vw,400px)", boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--red-bg)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="warning" size={20} color="var(--red)" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "var(--fg)", marginBottom: 6 }}>{title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>{message}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
          <Btn variant={confirmVariant} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Btn>
        </div>
      </div>
    </div>
  );
}

function AlertModal({ title, message, variant = "warning", onClose }) {
  const isError = variant === "error";
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "28px 28px 24px", width: "min(96vw,400px)", boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: isError ? "var(--red-bg)" : "var(--accent-bg)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="warning" size={20} color={isError ? "var(--red)" : "var(--accent)"} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "var(--fg)", marginBottom: 6 }}>{title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>{message}</div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Btn onClick={onClose}>OK</Btn>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 15 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  );
}

const inputStyle = {
  padding: "9px 12px", borderRadius: 8, border: "1.5px solid var(--border)",
  background: "var(--input-bg)", color: "var(--fg)", fontSize: 14, outline: "none",
  fontFamily: "inherit", transition: "border-color .15s", width: "100%", display: "block",
  boxSizing: "border-box",
};

function Btn({ children, onClick, variant = "primary", small, full, style: s = {} }) {
  const base = {
    padding: small ? "6px 12px" : "9px 18px",
    borderRadius: 8, border: "none", fontWeight: 600,
    fontSize: small ? 12 : 13, cursor: "pointer", fontFamily: "inherit",
    transition: "opacity .15s, transform .1s", display: "inline-flex", alignItems: "center", gap: 6,
    whiteSpace: "nowrap", width: full ? "100%" : "auto", justifyContent: full ? "center" : "flex-start",
    ...s,
  };
  const variants = {
    primary: { background: "var(--accent)", color: "#fff" },
    success: { background: "var(--green)", color: "#fff" },
    danger: { background: "var(--red)", color: "#fff" },
    ghost: { background: "transparent", color: "var(--fg)", border: "1.5px solid var(--border)" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick}>{children}</button>;
}

function Badge({ type }) {
  const isIn = type === "IN";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px",
      borderRadius: 20, fontSize: 11, fontWeight: 700,
      background: isIn ? "var(--green-bg)" : "var(--red-bg)",
      color: isIn ? "var(--green)" : "var(--red)", whiteSpace: "nowrap",
    }}>
      <Icon name={isIn ? "arrowup" : "arrowdown"} size={10} color={isIn ? "var(--green)" : "var(--red)"} />
      {isIn ? "IN" : "OUT"}
    </span>
  );
}

function AlertBanner({ type, movement, onClose }) {
  const isIn = type === "IN";
  const col = isIn ? "var(--green)" : "var(--red)";
  return (
    <div style={{
      background: isIn ? "var(--green-bg)" : "var(--red-bg)", border: `1px solid ${col}`, borderRadius: 10,
      padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "flex-start",
      justifyContent: "space-between", gap: 10, flexWrap: "wrap",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: col, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="check" size={14} color="#fff" />
        </div>
        <div>
          <div style={{ fontWeight: 700, color: col, fontSize: 13 }}>{isIn ? "Stock In" : "Stock Out"} recorded!</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>Ref: <strong>{movement.ref}</strong> · {movement.qty} units</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Btn small variant={isIn ? "success" : "danger"} onClick={() => printReceipt(movement, type)}>
          <Icon name="print" size={13} color="#fff" />Print
        </Btn>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", display: "flex" }}>
          <Icon name="close" size={16} />
        </button>
      </div>
    </div>
  );
}

// ─── Mobile card components ────────────────────────────────────────────────────
function MobileCard({ children, style = {} }) {
  return (
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 16px", marginBottom: 10, ...style }}>
      {children}
    </div>
  );
}

function MobileRow({ label, value, valueStyle = {} }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, gap: 8 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 13, color: "var(--fg)", textAlign: "right", ...valueStyle }}>{value}</span>
    </div>
  );
}

// ─── Page header component — always left-aligned ─────────────────────────────
function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, gap: 12, flexWrap: "wrap" }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--fg)", margin: 0, letterSpacing: "-0.3px", textAlign: "left" }}>{title}</h1>
        {subtitle && <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 4, margin: 0, textAlign: "left" }}>{subtitle}</p>}
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
}

// ─── Section label (e.g. "Recent Movements") — left-aligned ──────────────────
function SectionLabel({ children, style = {} }) {
  return (
    <div style={{ fontSize: 14, fontWeight: 700, color: "var(--fg)", marginBottom: 10, ...style }}>
      {children}
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ products, movements, suppliers }) {
  const { isMobile, isTablet } = useBreakpoint();

  const stats = useMemo(() => {
    const inM = movements.filter((m) => m.type === "IN");
    const outM = movements.filter((m) => m.type === "OUT");
    return {
      totalProducts: products.length,
      totalSuppliers: suppliers.length,
      totalValueIn: inM.reduce((a, m) => a + m.qty * m.price, 0),
      totalValueOut: outM.reduce((a, m) => a + m.qty * m.price, 0),
      lowStock: products.filter((p) => computeStock(p.id, movements) <= 10).length,
    };
  }, [products, movements, suppliers]);

  const recent = [...movements].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: "box", color: "var(--accent)", bg: "var(--accent-bg)" },
    { label: "Total Suppliers", value: stats.totalSuppliers, icon: "suppliers", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
    { label: "Stock In Value", value: fmt(stats.totalValueIn), icon: "arrowup", color: "var(--green)", bg: "var(--green-bg)" },
    { label: "Stock Out Value", value: fmt(stats.totalValueOut), icon: "arrowdown", color: "var(--red)", bg: "var(--red-bg)" },
    { label: "Low Stock Items", value: stats.lowStock, icon: "warning", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  ];

  return (
    <div>
      <PageHeader title="Dashboard Overview" subtitle="Welcome back. Here's your inventory snapshot." />

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fill,minmax(170px,1fr))", gap: 12, marginBottom: 28 }}>
        {cards.map((c) => (
          <div key={c.label} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 14px" }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
              <Icon name={c.icon} size={17} color={c.color} />
            </div>
            <div style={{ fontSize: isMobile ? 16 : 20, fontWeight: 800, color: "var(--fg)", marginBottom: 3 }}>{c.value}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <SectionLabel>Recent Movements</SectionLabel>

      {isMobile ? (
        <div>
          {recent.map((m) => (
            <MobileCard key={m.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>{m.ref}</span>
                <Badge type={m.type} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>{m.productName}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>{fmtDateShort(m.date)}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--fg)" }}>{fmt(m.qty * m.price)}</span>
              </div>
            </MobileCard>
          ))}
        </div>
      ) : (
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: isTablet ? 600 : 700 }}>
            <thead>
              <tr style={{ background: "var(--table-head)", borderBottom: "1px solid var(--border)" }}>
                <th style={THS}>Ref</th>
                <th style={THS}>Type</th>
                <th style={THS}>Product</th>
                <th style={THS}>Supplier</th>
                <th style={THS_R}>Qty</th>
                <th style={THS_R}>Value</th>
                <th style={THS}>Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((m) => (
                <tr key={m.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ ...TDS, fontWeight: 700, color: "var(--accent)", whiteSpace: "nowrap" }}>{m.ref}</td>
                  <td style={TDS}><Badge type={m.type} /></td>
                  <td style={{ ...TDS, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.productName}</td>
                  <td style={{ ...TDS, color: "var(--muted)", whiteSpace: "nowrap" }}>{m.supplierName}</td>
                  <td style={{ ...TDS_R, fontWeight: 700 }}>{m.qty}</td>
                  <td style={{ ...TDS_R, whiteSpace: "nowrap" }}>{fmt(m.qty * m.price)}</td>
                  <td style={{ ...TDS, color: "var(--muted)", whiteSpace: "nowrap" }}>{fmtDate(m.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Inventory ────────────────────────────────────────────────────────────────
function Inventory({ products, addProduct, movements }) {
  const { isMobile, isTablet } = useBreakpoint();
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", unit: "pcs" });

  const rows = useMemo(() =>
    products
      .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
      .map((p) => {
        const stock = computeStock(p.id, movements);
        const ins = movements.filter((m) => m.productId === p.id && m.type === "IN");
        const outs = movements.filter((m) => m.productId === p.id && m.type === "OUT");
        const avgCost = ins.length ? ins.reduce((a, m) => a + m.price, 0) / ins.length : 0;
        return { ...p, stock, totalIn: ins.reduce((a, m) => a + m.qty, 0), totalOut: outs.reduce((a, m) => a + m.qty, 0), avgCost };
      }),
    [products, movements, search]
  );

  const handleAdd = async () => {
    if (!form.name.trim()) return;
    await addProduct({ ...form, createdAt: new Date().toISOString() });
    setForm({ name: "", category: "", unit: "pcs" });
    setShowAdd(false);
  };

  return (
    <div>
      <PageHeader
        title="Inventory List"
        subtitle="Manage and track all your products."
        action={
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <div style={{ position: "relative", minWidth: 180 }}>
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                <Icon name="search" size={14} color="var(--muted)" />
              </span>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…"
                style={{ ...inputStyle, paddingLeft: 32 }} />
            </div>
            <Btn onClick={() => setShowAdd(true)}>
              <Icon name="plus" size={14} color="#fff" />Add Product
            </Btn>
          </div>
        }
      />

      {isMobile ? (
        <div>
          {rows.length === 0 && <div style={{ textAlign: "left", color: "var(--muted)", padding: "28px 0", fontSize: 13 }}>No products found.</div>}
          {rows.map((r) => (
            <MobileCard key={r.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--fg)" }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{r.category} · {r.unit}</div>
                </div>
                <span style={{ fontWeight: 800, fontSize: 16, color: r.stock <= 10 ? "var(--red)" : r.stock <= 30 ? "#f59e0b" : "var(--fg)", display: "flex", alignItems: "center", gap: 4 }}>
                  {r.stock}{r.stock <= 10 && <Icon name="warning" size={12} color="var(--red)" />}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 12px", paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                <MobileRow label="Total In" value={r.totalIn} valueStyle={{ color: "var(--green)", fontWeight: 700 }} />
                <MobileRow label="Total Out" value={r.totalOut} valueStyle={{ color: "var(--red)", fontWeight: 700 }} />
                <MobileRow label="Avg. Cost" value={fmt(r.avgCost)} />
                <MobileRow label="Stock Value" value={fmt(r.stock * r.avgCost)} valueStyle={{ color: "var(--accent)", fontWeight: 700 }} />
              </div>
            </MobileCard>
          ))}
        </div>
      ) : (
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: isTablet ? 620 : 800 }}>
            <thead>
              <tr style={{ background: "var(--table-head)", borderBottom: "1px solid var(--border)" }}>
                <th style={THS}>Product Name</th>
                <th style={THS}>Category</th>
                <th style={THS}>Unit</th>
                <th style={THS_R}>Total In</th>
                <th style={THS_R}>Total Out</th>
                <th style={THS_R}>Stock</th>
                {!isTablet && <th style={THS_R}>Avg. Cost</th>}
                <th style={THS_R}>Stock Value</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr><td colSpan={isTablet ? 7 : 8} style={{ padding: "28px 16px", textAlign: "left", color: "var(--muted)", fontSize: 13 }}>No products found.</td></tr>
              )}
              {rows.map((r) => (
                <tr key={r.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ ...TDS, fontWeight: 700, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.name}</td>
                  <td style={{ ...TDS, color: "var(--muted)" }}>{r.category}</td>
                  <td style={{ ...TDS, color: "var(--muted)" }}>{r.unit}</td>
                  <td style={{ ...TDS_R, color: "var(--green)", fontWeight: 700 }}>{r.totalIn}</td>
                  <td style={{ ...TDS_R, color: "var(--red)", fontWeight: 700 }}>{r.totalOut}</td>
                  <td style={TDS_R}>
                    <span style={{ fontWeight: 800, fontSize: 14, color: r.stock <= 10 ? "var(--red)" : r.stock <= 30 ? "#f59e0b" : "var(--fg)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                      {r.stock}{r.stock <= 10 && <Icon name="warning" size={12} color="var(--red)" />}
                    </span>
                  </td>
                  {!isTablet && <td style={TDS_R}>{fmt(r.avgCost)}</td>}
                  <td style={{ ...TDS_R, fontWeight: 700, color: "var(--accent)" }}>{fmt(r.stock * r.avgCost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAdd && (
        <Modal title="Add Product" onClose={() => setShowAdd(false)}>
          <Field label="Product Name *">
            <input style={inputStyle} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Mechanical Keyboard" />
          </Field>
          <Field label="Category">
            <input style={inputStyle} value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} placeholder="e.g. Electronics" />
          </Field>
          <Field label="Unit of Measure">
            <select style={inputStyle} value={form.unit} onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}>
              {["pcs", "box", "ream", "kg", "liter", "set", "unit"].map((u) => <option key={u}>{u}</option>)}
            </select>
          </Field>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
            <Btn variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Btn>
            <Btn onClick={handleAdd}>Save Product</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── Stock In ─────────────────────────────────────────────────────────────────
function StockIn({ products, suppliers, movements, addMovement }) {
  const { isMobile } = useBreakpoint();
  const [form, setForm] = useState({ productId: "", supplierId: "", qty: "", price: "", date: today(), ref: `PO-${Date.now().toString().slice(-6)}`, notes: "" });
  const [success, setSuccess] = useState(null);
  const [alertModal, setAlertModal] = useState(null);

  const selectedProduct = products.find((p) => p.id === form.productId);
  const currentStock = selectedProduct ? computeStock(selectedProduct.id, movements) : 0;

  const handleSubmit = async () => {
    if (!form.productId || !form.supplierId || !form.qty || !form.price) {
      return setAlertModal({ title: "Missing Fields", message: "Please fill in all required fields before recording stock in.", variant: "warning" });
    }
    const supplier = suppliers.find((s) => s.id === form.supplierId);
    const movement = {
      type: "IN", productId: form.productId, productName: selectedProduct.name,
      supplierId: form.supplierId, supplierName: supplier.name, qty: Number(form.qty),
      price: Number(form.price), date: form.date, ref: form.ref, notes: form.notes,
      createdAt: new Date().toISOString(),
    };
    await addMovement(movement);
    setSuccess({ ...movement, id: "pending" });
    setForm({ productId: "", supplierId: "", qty: "", price: "", date: today(), ref: `PO-${Date.now().toString().slice(-6)}`, notes: "" });
  };

  return (
    <div>
      <PageHeader title="Stock In" subtitle="Record incoming stock from suppliers." />
      {success && <AlertBanner type="IN" movement={success} onClose={() => setSuccess(null)} />}

      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: isMobile ? "16px" : "24px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "0 20px" }}>
          <Field label="Product *">
            <select style={inputStyle} value={form.productId} onChange={(e) => setForm((f) => ({ ...f, productId: e.target.value }))}>
              <option value="">— Select product —</option>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Supplier *">
            <select style={inputStyle} value={form.supplierId} onChange={(e) => setForm((f) => ({ ...f, supplierId: e.target.value }))}>
              <option value="">— Select supplier —</option>
              {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="Quantity *">
            <input type="number" min="1" style={inputStyle} value={form.qty} onChange={(e) => setForm((f) => ({ ...f, qty: e.target.value }))} placeholder="0" />
          </Field>
          <Field label="Unit Price / Cost (₱) *">
            <input type="number" min="0" style={inputStyle} value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} placeholder="0.00" />
          </Field>
          <Field label="Date Received *">
            <input type="date" style={inputStyle} value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          </Field>
          <Field label="Reference / PO Number">
            <input style={inputStyle} value={form.ref} onChange={(e) => setForm((f) => ({ ...f, ref: e.target.value }))} />
          </Field>
        </div>
        <Field label="Notes">
          <textarea style={{ ...inputStyle, minHeight: 64, resize: "vertical" }} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Optional notes…" />
        </Field>
        {selectedProduct && (
          <div style={{ background: "var(--table-head)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <span style={{ color: "var(--muted)" }}>Current: <strong style={{ color: "var(--fg)" }}>{currentStock} {selectedProduct.unit}</strong></span>
            {form.qty && <span style={{ color: "var(--muted)" }}>After: <strong style={{ color: "var(--green)" }}>{currentStock + Number(form.qty)}</strong></span>}
            {form.qty && form.price && <span style={{ color: "var(--muted)" }}>Total: <strong style={{ color: "var(--accent)" }}>{fmt(form.qty * form.price)}</strong></span>}
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Btn variant="success" onClick={handleSubmit} full={isMobile}>
            <Icon name="arrowup" size={14} color="#fff" />Record Stock In
          </Btn>
        </div>
      </div>
      {alertModal && <AlertModal title={alertModal.title} message={alertModal.message} variant={alertModal.variant} onClose={() => setAlertModal(null)} />}
    </div>
  );
}

// ─── Stock Out ────────────────────────────────────────────────────────────────
function StockOut({ products, movements, addMovement }) {
  const { isMobile } = useBreakpoint();
  const [form, setForm] = useState({ productId: "", qty: "", date: today(), ref: `SO-${Date.now().toString().slice(-6)}`, notes: "" });
  const [success, setSuccess] = useState(null);
  const [alertModal, setAlertModal] = useState(null);

  const selectedProduct = products.find((p) => p.id === form.productId);
  const currentStock = selectedProduct ? computeStock(selectedProduct.id, movements) : 0;
  const lastPrice = selectedProduct ? [...movements].filter((m) => m.productId === selectedProduct.id && m.type === "IN").slice(-1)[0]?.price || 0 : 0;

  const handleSubmit = async () => {
    if (!form.productId || !form.qty) {
      return setAlertModal({ title: "Missing Fields", message: "Please fill in all required fields before recording stock out.", variant: "warning" });
    }
    if (Number(form.qty) > currentStock) {
      return setAlertModal({ title: "Insufficient Stock", message: `You cannot release ${form.qty} units. Only ${currentStock} units are available in stock.`, variant: "error" });
    }
    const movement = {
      type: "OUT", productId: form.productId, productName: selectedProduct.name,
      supplierId: null, supplierName: "—", qty: Number(form.qty), price: lastPrice,
      date: form.date, ref: form.ref, notes: form.notes,
      createdAt: new Date().toISOString(),
    };
    await addMovement(movement);
    setSuccess({ ...movement, id: "pending" });
    setForm({ productId: "", qty: "", date: today(), ref: `SO-${Date.now().toString().slice(-6)}`, notes: "" });
  };

  return (
    <div>
      <PageHeader title="Stock Out" subtitle="Release stock from the warehouse." />
      {success && <AlertBanner type="OUT" movement={success} onClose={() => setSuccess(null)} />}

      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: isMobile ? "16px" : "24px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "0 20px" }}>
          <Field label="Product *">
            <select style={inputStyle} value={form.productId} onChange={(e) => setForm((f) => ({ ...f, productId: e.target.value }))}>
              <option value="">— Select product —</option>
              {products.map((p) => {
                const s = computeStock(p.id, movements);
                return <option key={p.id} value={p.id}>{p.name} (Stock: {s})</option>;
              })}
            </select>
          </Field>
          <Field label="Quantity *">
            <input type="number" min="1" max={currentStock || undefined} style={inputStyle} value={form.qty} onChange={(e) => setForm((f) => ({ ...f, qty: e.target.value }))} placeholder="0" />
          </Field>
          <Field label="Date Released *">
            <input type="date" style={inputStyle} value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          </Field>
          <Field label="Reference / SO Number">
            <input style={inputStyle} value={form.ref} onChange={(e) => setForm((f) => ({ ...f, ref: e.target.value }))} />
          </Field>
        </div>
        <Field label="Released To / Notes">
          <textarea style={{ ...inputStyle, minHeight: 64, resize: "vertical" }} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Department or reason for release…" />
        </Field>
        {selectedProduct && (
          <div style={{ background: "var(--table-head)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <span style={{ color: "var(--muted)" }}>Current: <strong style={{ color: currentStock <= 10 ? "var(--red)" : "var(--fg)" }}>{currentStock} {selectedProduct.unit}</strong></span>
            {form.qty && <span style={{ color: "var(--muted)" }}>Remaining: <strong style={{ color: (currentStock - Number(form.qty)) <= 10 ? "var(--red)" : "var(--green)" }}>{currentStock - Number(form.qty)}</strong></span>}
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Btn variant="danger" onClick={handleSubmit} full={isMobile}>
            <Icon name="arrowdown" size={14} color="#fff" />Record Stock Out
          </Btn>
        </div>
      </div>
      {alertModal && <AlertModal title={alertModal.title} message={alertModal.message} variant={alertModal.variant} onClose={() => setAlertModal(null)} />}
    </div>
  );
}

// ─── Movement History ──────────────────────────────────────────────────────────
function Movements({ movements, products }) {
  const { isMobile, isTablet } = useBreakpoint();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [productFilter, setProductFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(() =>
    [...movements].sort((a, b) => b.date.localeCompare(a.date)).filter((m) => {
      if (typeFilter !== "ALL" && m.type !== typeFilter) return false;
      if (productFilter && m.productId !== productFilter) return false;
      if (dateFrom && m.date < dateFrom) return false;
      if (dateTo && m.date > dateTo) return false;
      if (search &&
        !m.productName.toLowerCase().includes(search.toLowerCase()) &&
        !m.ref.toLowerCase().includes(search.toLowerCase()) &&
        !m.supplierName.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }),
    [movements, typeFilter, productFilter, dateFrom, dateTo, search]
  );

  const totalIn = filtered.filter((m) => m.type === "IN").reduce((a, m) => a + m.qty * m.price, 0);
  const totalOut = filtered.filter((m) => m.type === "OUT").reduce((a, m) => a + m.qty * m.price, 0);

  const printReport = () => {
    const w = window.open("", "_blank", "width=900,height=700");
    const rows = filtered.map((m) =>
      `<tr><td>${m.ref}</td><td>${m.type}</td><td>${m.productName}</td><td>${m.supplierName}</td><td>${m.qty}</td><td>₱${m.price.toLocaleString()}</td><td>₱${(m.qty * m.price).toLocaleString()}</td><td>${fmtDate(m.date)}</td><td>${m.notes || "—"}</td></tr>`
    ).join("");
    w.document.write(`<html><head><title>Movement Report</title>
      <style>body{font-family:Arial,sans-serif;margin:30px;font-size:13px}table{width:100%;border-collapse:collapse}
      th,td{border:1px solid #ddd;padding:7px 10px;text-align:left}th{background:#f3f4f6;font-weight:700}
      .summary{margin-top:16px;font-weight:700}</style></head><body>
      <h1>Stock Movement Report</h1>
      <p>Generated: ${new Date().toLocaleString("en-PH")} · ${filtered.length} records</p>
      <table><thead><tr><th>Ref</th><th>Type</th><th>Product</th><th>Supplier</th><th>Qty</th><th>Price</th><th>Value</th><th>Date</th><th>Notes</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <div class="summary">IN: ₱${totalIn.toLocaleString(undefined, { minimumFractionDigits: 2 })} | OUT: ₱${totalOut.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
      <script>window.onload=()=>window.print()<\/script></body></html>`);
    w.document.close();
  };

  return (
    <div>
      <PageHeader
        title="Movement History"
        subtitle="Full log of all stock in and stock out transactions."
        action={<Btn small variant="ghost" onClick={printReport}><Icon name="print" size={13} />Print Report</Btn>}
      />

      {/* Filters */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto auto auto auto", gap: 8, marginBottom: 12 }}>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
            <Icon name="search" size={14} color="var(--muted)" />
          </span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search ref, product, supplier…"
            style={{ ...inputStyle, paddingLeft: 32 }} />
        </div>
        <select style={{ ...inputStyle, width: "auto", minWidth: 110 }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="ALL">All Types</option>
          <option value="IN">Stock In</option>
          <option value="OUT">Stock Out</option>
        </select>
        {!isMobile && (
          <select style={{ ...inputStyle, width: "auto", minWidth: 140 }} value={productFilter} onChange={(e) => setProductFilter(e.target.value)}>
            <option value="">All Products</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        )}
        <input type="date" style={{ ...inputStyle, width: "auto" }} value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
        <input type="date" style={{ ...inputStyle, width: "auto" }} value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
      </div>

      {isMobile && (
        <select style={{ ...inputStyle, marginBottom: 12 }} value={productFilter} onChange={(e) => setProductFilter(e.target.value)}>
          <option value="">All Products</option>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      )}

      {/* Summary pills */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{ background: "var(--green-bg)", border: "1px solid var(--green)", borderRadius: 8, padding: "8px 14px", fontSize: 12, color: "var(--green)", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="arrowup" size={12} color="var(--green)" />IN: {fmt(totalIn)}
        </div>
        <div style={{ background: "var(--red-bg)", border: "1px solid var(--red)", borderRadius: 8, padding: "8px 14px", fontSize: 12, color: "var(--red)", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="arrowdown" size={12} color="var(--red)" />OUT: {fmt(totalOut)}
        </div>
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 14px", fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{filtered.length} records</div>
      </div>

      {/* Mobile card list */}
      {isMobile ? (
        <div>
          {filtered.length === 0 && <div style={{ color: "var(--muted)", padding: "28px 0", fontSize: 13 }}>No records found.</div>}
          {filtered.map((m) => (
            <MobileCard key={m.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>{m.ref}</span>
                <Badge type={m.type} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)", marginBottom: 2 }}>{m.productName}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>{m.supplierName} · {fmtDateShort(m.date)}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Qty: <strong style={{ color: "var(--fg)" }}>{m.qty}</strong></span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>{fmt(m.qty * m.price)}</span>
              </div>
              {m.notes && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6, fontStyle: "italic" }}>{m.notes}</div>}
              <div style={{ marginTop: 10, display: "flex", justifyContent: "flex-end" }}>
                <button onClick={() => printReceipt(m, m.type)} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 6, cursor: "pointer", padding: "5px 10px", display: "flex", alignItems: "center", gap: 5, color: "var(--muted)", fontSize: 12 }}>
                  <Icon name="print" size={12} />Print
                </button>
              </div>
            </MobileCard>
          ))}
        </div>
      ) : (
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: isTablet ? 700 : 950 }}>
            <thead>
              <tr style={{ background: "var(--table-head)", borderBottom: "1px solid var(--border)" }}>
                <th style={THS}>Ref No.</th>
                <th style={THS}>Type</th>
                <th style={THS}>Product</th>
                {!isTablet && <th style={THS}>Supplier</th>}
                <th style={THS_R}>Qty</th>
                {!isTablet && <th style={THS_R}>Unit Price</th>}
                <th style={THS_R}>Total Value</th>
                <th style={THS}>Date</th>
                {!isTablet && <th style={THS}>Notes</th>}
                <th style={THS}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={isTablet ? 7 : 10} style={{ padding: "28px 16px", textAlign: "left", color: "var(--muted)", fontSize: 13 }}>No records found.</td></tr>
              )}
              {filtered.map((m) => (
                <tr key={m.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ ...TDS, fontWeight: 700, color: "var(--accent)", whiteSpace: "nowrap" }}>{m.ref}</td>
                  <td style={TDS}><Badge type={m.type} /></td>
                  <td style={{ ...TDS, fontWeight: 600, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.productName}</td>
                  {!isTablet && <td style={{ ...TDS, color: "var(--muted)", whiteSpace: "nowrap" }}>{m.supplierName}</td>}
                  <td style={{ ...TDS_R, fontWeight: 700 }}>{m.qty}</td>
                  {!isTablet && <td style={TDS_R}>{fmt(m.price)}</td>}
                  <td style={{ ...TDS_R, fontWeight: 700, color: "var(--accent)", whiteSpace: "nowrap" }}>{fmt(m.qty * m.price)}</td>
                  <td style={{ ...TDS, color: "var(--muted)", whiteSpace: "nowrap" }}>{fmtDate(m.date)}</td>
                  {!isTablet && <td style={{ ...TDS, color: "var(--muted)", maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.notes || "—"}</td>}
                  <td style={TDS}>
                    <button onClick={() => printReceipt(m, m.type)} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 6, cursor: "pointer", padding: "5px 8px", display: "flex", alignItems: "center", color: "var(--muted)" }}>
                      <Icon name="print" size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Suppliers ────────────────────────────────────────────────────────────────
function Suppliers({ suppliers, addSupplier, deleteSupplier, movements }) {
  const { isMobile } = useBreakpoint();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", email: "", phone: "" });
  const [confirmDelete, setConfirmDelete] = useState(null); // holds supplier to delete

  const handleAdd = async () => {
    if (!form.name.trim()) return;
    await addSupplier({ ...form, createdAt: new Date().toISOString() });
    setForm({ name: "", contact: "", email: "", phone: "" });
    setShowAdd(false);
  };

  const handleDelete = (supplier) => {
    setConfirmDelete(supplier);
  };

  const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const avatarColors = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];
  const avatarColor = (id) => avatarColors[parseInt(id.replace(/\D/g, ""), 10) % avatarColors.length];

  return (
    <div>
      <PageHeader
        title="Supplier Management"
        subtitle="Manage your supplier directory and contacts."
        action={<Btn onClick={() => setShowAdd(true)} full={isMobile}><Icon name="plus" size={14} color="#fff" />Add Supplier</Btn>}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 14 }}>
        {suppliers.map((s) => {
          const transactions = movements.filter((m) => m.supplierId === s.id).length;
          const totalValue = movements.filter((m) => m.supplierId === s.id).reduce((a, m) => a + m.qty * m.price, 0);
          return (
            <div key={s.id} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: avatarColor(s.id), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{initials(s.name)}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--fg)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                    <Icon name="person" size={12} color="var(--muted)" />{s.contact}
                  </div>
                </div>
                <button onClick={() => handleDelete(s)} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 6, cursor: "pointer", padding: "5px 8px", display: "flex", alignItems: "center", color: "var(--muted)", flexShrink: 0 }}>
                  <Icon name="trash" size={13} />
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "var(--muted)", marginBottom: 5, overflow: "hidden" }}>
                <Icon name="email" size={13} color="var(--muted)" />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.email}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>
                <Icon name="phone" size={13} color="var(--muted)" />{s.phone}
              </div>
              <div style={{ display: "flex", gap: 12, borderTop: "1px solid var(--border)", paddingTop: 12 }}>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "var(--accent)" }}>{transactions}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Transactions</div>
                </div>
                <div style={{ width: 1, background: "var(--border)" }} />
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "var(--green)" }}>{fmt(totalValue)}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Total Purchased</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showAdd && (
        <Modal title="Add Supplier" onClose={() => setShowAdd(false)}>
          <Field label="Company Name *">
            <input style={inputStyle} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. TechParts Inc." />
          </Field>
          <Field label="Contact Person">
            <input style={inputStyle} value={form.contact} onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))} placeholder="e.g. Juan dela Cruz" />
          </Field>
          <Field label="Email">
            <input type="email" style={inputStyle} value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="e.g. juan@company.com" />
          </Field>
          <Field label="Phone">
            <input style={inputStyle} value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="e.g. 0917-123-4567" />
          </Field>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
            <Btn variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Btn>
            <Btn onClick={handleAdd}>Save Supplier</Btn>
          </div>
        </Modal>
      )}
      {confirmDelete && (
        <ConfirmModal
          title="Remove Supplier"
          message={`Are you sure you want to remove "${confirmDelete.name}"? This action cannot be undone.`}
          confirmLabel="Remove"
          confirmVariant="danger"
          onConfirm={() => deleteSupplier(confirmDelete.id)}
          onClose={() => setConfirmDelete(null)}
        />
      )}
    </div>
  );
}

// ─── Nav Items ────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "inventory", label: "Inventory", icon: "inventory" },
  { id: "stockin", label: "Stock In", icon: "stockin" },
  { id: "stockout", label: "Stock Out", icon: "stockout" },
  { id: "movements", label: "Movement History", icon: "movements" },
  { id: "suppliers", label: "Suppliers", icon: "suppliers" },
];

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isMobile, isTablet } = useBreakpoint();

  // ── Firestore real-time data ──
  const { data: products, loading: loadingProducts } = useCollection("products", "name");
  const { data: suppliers, loading: loadingSuppliers } = useCollection("suppliers", "name");
  const { data: movements, loading: loadingMovements } = useCollection("movements", "date");

  const loading = loadingProducts || loadingSuppliers || loadingMovements;

  // ── Firestore write helpers ──
  const addProduct = useCallback(async (data) => {
    await addDoc(collection(db, "products"), data);
  }, []);

  const addSupplier = useCallback(async (data) => {
    await addDoc(collection(db, "suppliers"), data);
  }, []);

  const deleteSupplier = useCallback(async (id) => {
    await deleteDoc(doc(db, "suppliers", id));
  }, []);

  const addMovement = useCallback(async (data) => {
    await addDoc(collection(db, "movements"), data);
  }, []);

  useEffect(() => { if (isMobile) setSidebarOpen(false); }, [isMobile]);

  const lightVars = `
    --bg:#f1f5f9;--card:#ffffff;--border:#e2e8f0;
    --fg:#0f172a;--muted:#64748b;--accent:#2563eb;--accent-bg:rgba(37,99,235,0.08);
    --green:#059669;--red:#dc2626;
    --green-bg:rgba(5,150,105,0.08);--red-bg:rgba(220,38,38,0.08);
    --table-head:#f8fafc;--input-bg:#ffffff;
    --sidebar-bg:#1e293b;--sidebar-border:rgba(255,255,255,0.06);
    --sidebar-fg:rgba(255,255,255,0.55);--sidebar-active-bg:rgba(37,99,235,0.28);--sidebar-active-fg:#93c5fd;
    --sidebar-logo:#2563eb;--sidebar-bottom:rgba(255,255,255,0.06);
  `;
  const darkVars = `
    --bg:#0d1117;--card:#161b22;--border:#21262d;
    --fg:#e6edf3;--muted:#8b949e;--accent:#58a6ff;--accent-bg:rgba(88,166,255,0.1);
    --green:#3fb950;--red:#f85149;
    --green-bg:rgba(63,185,80,0.1);--red-bg:rgba(248,81,73,0.1);
    --table-head:#1c2128;--input-bg:#0d1117;
    --sidebar-bg:#010409;--sidebar-border:rgba(255,255,255,0.05);
    --sidebar-fg:rgba(255,255,255,0.5);--sidebar-active-bg:rgba(88,166,255,0.15);--sidebar-active-fg:#58a6ff;
    --sidebar-logo:#58a6ff;--sidebar-bottom:rgba(255,255,255,0.05);
  `;

  const navigate = (id) => {
    setPage(id);
    if (isMobile) setMobileMenuOpen(false);
  };

  const pageContent = {
    dashboard: <Dashboard products={products} movements={movements} suppliers={suppliers} />,
    inventory: <Inventory products={products} addProduct={addProduct} movements={movements} />,
    stockin: <StockIn products={products} suppliers={suppliers} movements={movements} addMovement={addMovement} />,
    stockout: <StockOut products={products} movements={movements} addMovement={addMovement} />,
    movements: <Movements movements={movements} products={products} />,
    suppliers: <Suppliers suppliers={suppliers} addSupplier={addSupplier} deleteSupplier={deleteSupplier} movements={movements} />,
  };

  const currentLabel = NAV_ITEMS.find((n) => n.id === page)?.label || "";

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#f1f5f9", flexDirection: "column", gap: 16 }}>
        <div style={{ width: 40, height: 40, border: "3px solid #e2e8f0", borderTop: "3px solid #2563eb", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        <div style={{ fontSize: 14, color: "#64748b", fontFamily: "system-ui, sans-serif" }}>Loading WMS data…</div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}
        :root{${dark ? darkVars : lightVars}}
        body{font-family:'DM Sans',system-ui,sans-serif;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px;}
        input:focus,select:focus,textarea:focus{border-color:var(--accent)!important;box-shadow:0 0 0 3px rgba(88,166,255,0.15);}
        button{font-family:inherit;}
        button:hover{opacity:0.85;}
        button:active{transform:scale(0.97);}
        .nav-btn{transition:background 0.15s,color 0.15s;}
        .nav-btn:hover{background:rgba(255,255,255,0.07)!important;opacity:1!important;}
      `}</style>

      <div style={{ display: "flex", position: "fixed", inset: 0, overflow: "hidden", background: "var(--bg)", color: "var(--fg)" }}>

        {/* Mobile overlay */}
        {isMobile && mobileMenuOpen && (
          <div onClick={() => setMobileMenuOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 900 }} />
        )}

        {/* Sidebar */}
        <div style={{
          width: isMobile ? 0 : (sidebarOpen ? 220 : 56),
          minWidth: isMobile ? 0 : (sidebarOpen ? 220 : 56),
          position: isMobile ? "fixed" : "relative",
          left: isMobile ? (mobileMenuOpen ? 0 : -260) : 0,
          top: 0, bottom: 0, zIndex: isMobile ? 1000 : "auto",
          background: "var(--sidebar-bg)",
          borderRight: "1px solid var(--sidebar-border)",
          display: "flex", flexDirection: "column",
          transition: isMobile ? "left .22s ease" : "width .22s ease,min-width .22s ease",
          overflow: "hidden", flexShrink: 0, height: "100%",
          ...(isMobile ? { width: 260 } : {}),
        }}>
          {/* Logo */}
          <div style={{ padding: "16px 14px 12px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--sidebar-border)", flexShrink: 0 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--sidebar-logo)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon name="box" size={16} color="#fff" />
            </div>
            {(sidebarOpen || isMobile) && (
              <div style={{ overflow: "hidden", flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#fff", lineHeight: 1.2, whiteSpace: "nowrap" }}>WMS</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontWeight: 500, whiteSpace: "nowrap" }}>Warehouse Manager</div>
              </div>
            )}
            {isMobile && (
              <button onClick={() => setMobileMenuOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", display: "flex", padding: 4 }}>
                <Icon name="close" size={18} />
              </button>
            )}
          </div>

          {/* Nav */}
          <nav style={{ padding: "10px 6px", flex: 1, overflowY: "auto" }}>
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <button key={item.id} className="nav-btn" onClick={() => navigate(item.id)} style={{
                  width: "100%", display: "flex", alignItems: "center",
                  gap: (sidebarOpen || isMobile) ? 10 : 0,
                  justifyContent: (sidebarOpen || isMobile) ? "flex-start" : "center",
                  padding: (sidebarOpen || isMobile) ? "9px 12px" : "10px 0",
                  borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2,
                  background: active ? "var(--sidebar-active-bg)" : "transparent",
                  color: active ? "var(--sidebar-active-fg)" : "var(--sidebar-fg)",
                  fontWeight: active ? 700 : 500, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden",
                }}>
                  <Icon name={item.icon} size={17} color={active ? "var(--sidebar-active-fg)" : "var(--sidebar-fg)"} />
                  {(sidebarOpen || isMobile) && <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {/* Bottom controls */}
          <div style={{ padding: "8px 6px", borderTop: "1px solid var(--sidebar-bottom)", flexShrink: 0 }}>
            <button className="nav-btn" onClick={() => setDark((d) => !d)} style={{
              width: "100%", display: "flex", alignItems: "center",
              gap: (sidebarOpen || isMobile) ? 10 : 0, justifyContent: (sidebarOpen || isMobile) ? "flex-start" : "center",
              padding: (sidebarOpen || isMobile) ? "9px 12px" : "10px 0",
              borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2,
              background: "transparent", color: "var(--sidebar-fg)", fontSize: 13, fontWeight: 500,
            }}>
              <Icon name={dark ? "sun" : "moon"} size={17} color="var(--sidebar-fg)" />
              {(sidebarOpen || isMobile) && <span style={{ whiteSpace: "nowrap" }}>{dark ? "Light Mode" : "Dark Mode"}</span>}
            </button>
            {!isMobile && (
              <button className="nav-btn" onClick={() => setSidebarOpen((o) => !o)} style={{
                width: "100%", display: "flex", alignItems: "center",
                gap: sidebarOpen ? 10 : 0, justifyContent: sidebarOpen ? "flex-start" : "center",
                padding: sidebarOpen ? "9px 12px" : "10px 0",
                borderRadius: 8, border: "none", cursor: "pointer",
                background: "transparent", color: "var(--sidebar-fg)", fontSize: 13, fontWeight: 500,
              }}>
                <Icon name={sidebarOpen ? "collapse" : "expand"} size={17} color="var(--sidebar-fg)" />
                {sidebarOpen && <span style={{ whiteSpace: "nowrap" }}>Collapse</span>}
              </button>
            )}
          </div>
        </div>

        {/* Main area */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Mobile top bar */}
          {isMobile && (
            <div style={{ background: "var(--card)", borderBottom: "1px solid var(--border)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, flexShrink: 0, zIndex: 100 }}>
              <button onClick={() => setMobileMenuOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", color: "var(--fg)", padding: 4 }}>
                <Icon name="menu" size={22} />
              </button>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>WMS</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "var(--fg)" }}>{currentLabel}</div>
              </div>
              <button onClick={() => setDark((d) => !d)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", color: "var(--muted)", padding: 4 }}>
                <Icon name={dark ? "sun" : "moon"} size={20} />
              </button>
            </div>
          )}

          {/* Scrollable content */}
          <div style={{ flex: 1, overflowY: "auto", padding: isMobile ? "16px" : isTablet ? "20px 24px" : "28px 32px", textAlign: "left" }}>
            {pageContent[page]}
          </div>
        </div>
      </div>
    </>
  );
}