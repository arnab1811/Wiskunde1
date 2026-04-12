import { useState } from "react";

const SHAPES = {
  rechthoek: {
    name: "Rechthoek", color: "#f7c948", icon: "▬",
    formulas: ["P = 2 × (l + b)", "O = l × b"],
    desc: "Een rechthoek heeft twee paar evenwijdige zijden. l = lengte, b = breedte.",
    example: "l = 8 cm, b = 5 cm\nO = 8 × 5 = 40 cm²\nP = 2 × (8+5) = 26 cm",
    inputs: [{ id: "l", label: "Lengte (l)", unit: "cm" }, { id: "b", label: "Breedte (b)", unit: "cm" }],
    calc(v) {
      const l = +v.l, b = +v.b;
      if (!l || !b) return null;
      return {
        title: "Rechthoek",
        lines: [
          "── Oppervlakte ──",
          `O = l × b`,
          `O = ${l} × ${b}`,
          `O = ${(l * b).toFixed(2)} cm²`,
          "",
          "── Omtrek ──",
          `P = 2 × (l + b)`,
          `P = 2 × (${l} + ${b})`,
          `P = ${2 * (l + b)} cm`,
        ],
        answer: `O = ${(l * b).toFixed(2)} cm²`,
      };
    },
    svg: (
      <svg viewBox="0 0 120 80" width="120" height="80">
        <rect x="10" y="15" width="100" height="50" fill="none" stroke="#f7c948" strokeWidth="2.5" rx="2"/>
        <text x="60" y="46" fill="#f7c948" fontSize="11" textAnchor="middle" fontFamily="monospace">l × b</text>
        <text x="60" y="72" fill="#888" fontSize="9" textAnchor="middle">l</text>
        <text x="4" y="42" fill="#888" fontSize="9" textAnchor="middle">b</text>
      </svg>
    ),
  },
  vierkant: {
    name: "Vierkant", color: "#4fd1c5", icon: "■",
    formulas: ["P = 4 × z", "O = z²"],
    desc: "Een vierkant heeft vier gelijke zijden. z = zijdelengte.",
    example: "z = 6 cm\nO = 6² = 36 cm²\nP = 4 × 6 = 24 cm",
    inputs: [{ id: "z", label: "Zijde (z)", unit: "cm" }],
    calc(v) {
      const z = +v.z;
      if (!z) return null;
      return {
        title: "Vierkant",
        lines: [
          "── Oppervlakte ──",
          `O = z²`,
          `O = ${z}²`,
          `O = ${(z * z).toFixed(2)} cm²`,
          "",
          "── Omtrek ──",
          `P = 4 × z`,
          `P = 4 × ${z}`,
          `P = ${4 * z} cm`,
        ],
        answer: `O = ${(z * z).toFixed(2)} cm²`,
      };
    },
    svg: (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <rect x="10" y="10" width="60" height="60" fill="none" stroke="#4fd1c5" strokeWidth="2.5"/>
        <text x="40" y="44" fill="#4fd1c5" fontSize="11" textAnchor="middle" fontFamily="monospace">z²</text>
      </svg>
    ),
  },
  driehoek: {
    name: "Driehoek", color: "#a78bfa", icon: "▲",
    formulas: ["O = ½ × g × h"],
    desc: "g = grondlijn (basis), h = hoogte (loodrecht op de grondlijn).",
    example: "g = 10 cm, h = 6 cm\nO = ½ × 10 × 6 = 30 cm²",
    inputs: [{ id: "g", label: "Grondlijn (g)", unit: "cm" }, { id: "h", label: "Hoogte (h)", unit: "cm" }],
    calc(v) {
      const g = +v.g, h = +v.h;
      if (!g || !h) return null;
      return {
        title: "Driehoek",
        lines: [
          "── Oppervlakte ──",
          `O = ½ × g × h`,
          `O = ½ × ${g} × ${h}`,
          `O = ${(0.5 * g * h).toFixed(2)} cm²`,
        ],
        answer: `O = ${(0.5 * g * h).toFixed(2)} cm²`,
      };
    },
    svg: (
      <svg viewBox="0 0 120 90" width="120" height="90">
        <polygon points="60,10 10,78 110,78" fill="none" stroke="#a78bfa" strokeWidth="2.5"/>
        <line x1="60" y1="10" x2="60" y2="78" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4"/>
        <text x="68" y="50" fill="#a78bfa" fontSize="9" fontFamily="monospace">h</text>
        <text x="60" y="88" fill="#888" fontSize="9" textAnchor="middle">g</text>
      </svg>
    ),
  },
  cirkel: {
    name: "Cirkel", color: "#f87171", icon: "●",
    formulas: ["C = 2 × π × r", "O = π × r²", "d = 2r"],
    desc: "r = straal, d = diameter (= 2r). π ≈ 3,14159.",
    example: "r = 5 cm\nO = π × 5² ≈ 78,54 cm²\nC = 2 × π × 5 ≈ 31,42 cm",
    inputs: [{ id: "r", label: "Straal (r)", unit: "cm" }],
    calc(v) {
      const r = +v.r;
      if (!r) return null;
      return {
        title: "Cirkel",
        lines: [
          "── Oppervlakte ──",
          `O = π × r²`,
          `O = π × ${r}²`,
          `O = ${(Math.PI * r * r).toFixed(2)} cm²`,
          "",
          "── Omtrek ──",
          `C = 2 × π × r`,
          `C = 2 × π × ${r}`,
          `C = ${(2 * Math.PI * r).toFixed(2)} cm`,
        ],
        answer: `O = ${(Math.PI * r * r).toFixed(2)} cm²`,
      };
    },
    svg: (
      <svg viewBox="0 0 90 90" width="90" height="90">
        <circle cx="45" cy="45" r="32" fill="none" stroke="#f87171" strokeWidth="2.5"/>
        <line x1="45" y1="45" x2="77" y2="45" stroke="#f87171" strokeWidth="1.5"/>
        <text x="60" y="40" fill="#f87171" fontSize="9" fontFamily="monospace">r</text>
        <circle cx="45" cy="45" r="3" fill="#f87171"/>
      </svg>
    ),
  },
  parallellogram: {
    name: "Parallellogram", color: "#f7c948", icon: "▰",
    formulas: ["O = z × h"],
    desc: "z = zijde (basis), h = loodrechte hoogte tussen de evenwijdige zijden.",
    example: "z = 8 cm, h = 5 cm\nO = 8 × 5 = 40 cm²",
    inputs: [{ id: "z", label: "Zijde (z)", unit: "cm" }, { id: "h", label: "Hoogte (h)", unit: "cm" }],
    calc(v) {
      const z = +v.z, h = +v.h;
      if (!z || !h) return null;
      return {
        title: "Parallellogram",
        lines: [
          "── Oppervlakte ──",
          `O = z × h`,
          `O = ${z} × ${h}`,
          `O = ${(z * h).toFixed(2)} cm²`,
        ],
        answer: `O = ${(z * h).toFixed(2)} cm²`,
      };
    },
    svg: (
      <svg viewBox="0 0 120 80" width="120" height="80">
        <polygon points="25,70 15,15 95,15 105,70" fill="none" stroke="#f7c948" strokeWidth="2.5"/>
        <line x1="25" y1="15" x2="25" y2="70" stroke="#f7c948" strokeWidth="1.5" strokeDasharray="4"/>
        <text x="28" y="47" fill="#f7c948" fontSize="9" fontFamily="monospace">h</text>
      </svg>
    ),
  },
  trapezium: {
    name: "Trapezium", color: "#4fd1c5", icon: "⏢",
    formulas: ["O = ½ × (a + b) × h"],
    desc: "a en b zijn de twee evenwijdige zijden. h = loodrechte hoogte.",
    example: "a = 6, b = 10, h = 4 cm\nO = ½ × (6+10) × 4 = 32 cm²",
    inputs: [
      { id: "a", label: "Zijde a", unit: "cm" },
      { id: "b", label: "Zijde b", unit: "cm" },
      { id: "h", label: "Hoogte (h)", unit: "cm" },
    ],
    calc(v) {
      const a = +v.a, b = +v.b, h = +v.h;
      if (!a || !b || !h) return null;
      return {
        title: "Trapezium",
        lines: [
          "── Oppervlakte ──",
          `O = ½ × (a + b) × h`,
          `O = ½ × (${a} + ${b}) × ${h}`,
          `O = ½ × ${a + b} × ${h}`,
          `O = ${(0.5 * (a + b) * h).toFixed(2)} cm²`,
        ],
        answer: `O = ${(0.5 * (a + b) * h).toFixed(2)} cm²`,
      };
    },
    svg: (
      <svg viewBox="0 0 120 80" width="120" height="80">
        <polygon points="25,15 95,15 110,65 10,65" fill="none" stroke="#4fd1c5" strokeWidth="2.5"/>
        <text x="60" y="45" fill="#4fd1c5" fontSize="9" textAnchor="middle" fontFamily="monospace">½(a+b)h</text>
      </svg>
    ),
  },
  quader: {
    name: "Quader (balk)", color: "#a78bfa", icon: "▪",
    formulas: ["V = l × b × h", "O = 2(lb + lh + bh)"],
    desc: "Een quader (balk) heeft zes rechthoekige vlakken. l=lengte, b=breedte, h=hoogte.",
    example: "l=5, b=3, h=4 cm\nV = 5×3×4 = 60 cm³\nO = 2(15+20+12) = 94 cm²",
    inputs: [
      { id: "l", label: "Lengte (l)", unit: "cm" },
      { id: "b", label: "Breedte (b)", unit: "cm" },
      { id: "h", label: "Hoogte (h)", unit: "cm" },
    ],
    calc(v) {
      const l = +v.l, b = +v.b, h = +v.h;
      if (!l || !b || !h) return null;
      const V = l * b * h;
      const O = 2 * (l * b + l * h + b * h);
      return {
        title: "Quader",
        lines: [
          "── Inhoud ──",
          `V = l × b × h`,
          `V = ${l} × ${b} × ${h}`,
          `V = ${V.toFixed(2)} cm³`,
          "",
          "── Oppervlak ──",
          `O = 2(lb + lh + bh)`,
          `O = 2(${l * b} + ${l * h} + ${b * h})`,
          `O = ${O.toFixed(2)} cm²`,
        ],
        answer: `V = ${V.toFixed(2)} cm³`,
      };
    },
    svg: (
      <svg viewBox="0 0 110 90" width="110" height="90">
        <rect x="10" y="30" width="60" height="50" fill="none" stroke="#a78bfa" strokeWidth="2"/>
        <polygon points="10,30 30,10 90,10 70,30" fill="none" stroke="#a78bfa" strokeWidth="2"/>
        <line x1="70" y1="30" x2="90" y2="10" stroke="#a78bfa" strokeWidth="2"/>
        <line x1="70" y1="80" x2="90" y2="60" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4"/>
        <line x1="90" y1="10" x2="90" y2="60" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4"/>
      </svg>
    ),
  },
  kubus: {
    name: "Kubus", color: "#f87171", icon: "⬛",
    formulas: ["V = z³", "O = 6 × z²"],
    desc: "Een kubus heeft zes gelijke vierkante vlakken. z = zijdelengte.",
    example: "z = 4 cm\nV = 4³ = 64 cm³\nO = 6 × 16 = 96 cm²",
    inputs: [{ id: "z", label: "Zijde (z)", unit: "cm" }],
    calc(v) {
      const z = +v.z;
      if (!z) return null;
      return {
        title: "Kubus",
        lines: [
          "── Inhoud ──",
          `V = z³`,
          `V = ${z}³`,
          `V = ${(z ** 3).toFixed(2)} cm³`,
          "",
          "── Oppervlak ──",
          `O = 6 × z²`,
          `O = 6 × ${z * z}`,
          `O = ${6 * z * z} cm²`,
        ],
        answer: `V = ${(z ** 3).toFixed(2)} cm³`,
      };
    },
    svg: (
      <svg viewBox="0 0 90 90" width="90" height="90">
        <rect x="8" y="30" width="50" height="50" fill="none" stroke="#f87171" strokeWidth="2"/>
        <polygon points="8,30 28,10 78,10 58,30" fill="none" stroke="#f87171" strokeWidth="2"/>
        <line x1="58" y1="30" x2="78" y2="10" stroke="#f87171" strokeWidth="2"/>
        <line x1="58" y1="80" x2="78" y2="60" stroke="#f87171" strokeWidth="1.5" strokeDasharray="4"/>
        <line x1="78" y1="10" x2="78" y2="60" stroke="#f87171" strokeWidth="1.5" strokeDasharray="4"/>
      </svg>
    ),
  },
};

const QUIZ = [
  { q: "Wat is de oppervlakte van een rechthoek met l = 9 cm en b = 4 cm?", fig: "l = 9 cm, b = 4 cm", opts: ["26 cm²","36 cm²","13 cm²","72 cm²"], ans: 1, exp: "O = l × b = 9 × 4 = 36 cm². (26 cm is de omtrek)" },
  { q: "Bereken de oppervlakte van een driehoek met grondlijn 12 cm en hoogte 5 cm.", fig: "g = 12 cm, h = 5 cm", opts: ["30 cm²","60 cm²","17 cm²","120 cm²"], ans: 0, exp: "O = ½ × g × h = ½ × 12 × 5 = 30 cm²" },
  { q: "Wat is de omtrek van een vierkant met zijde 7 cm?", fig: "z = 7 cm", opts: ["49 cm","28 cm","14 cm","21 cm"], ans: 1, exp: "P = 4 × z = 4 × 7 = 28 cm" },
  { q: "Een cirkel heeft straal 10 cm. Wat is de oppervlakte? (π ≈ 3,14)", fig: "r = 10 cm", opts: ["62,8 cm²","314 cm²","100 cm²","31,4 cm²"], ans: 1, exp: "O = π × r² = 3,14 × 100 = 314 cm²" },
  { q: "Wat is de inhoud van een quader met l=5, b=4, h=3 cm?", fig: "l=5 cm, b=4 cm, h=3 cm", opts: ["47 cm³","60 cm³","94 cm³","20 cm³"], ans: 1, exp: "V = l × b × h = 5 × 4 × 3 = 60 cm³" },
  { q: "Hoeveel cm² is 1 m²?", fig: "1 m = 100 cm", opts: ["100 cm²","1.000 cm²","10.000 cm²","1.000.000 cm²"], ans: 2, exp: "1 m = 100 cm → 1 m² = 100 × 100 = 10.000 cm²" },
  { q: "Een kubus heeft zijde z = 3 cm. Wat is de inhoud?", fig: "z = 3 cm", opts: ["9 cm³","18 cm³","27 cm³","54 cm³"], ans: 2, exp: "V = z³ = 3³ = 27 cm³" },
  { q: "Oppervlakte van een trapezium met a=5, b=9, h=4 cm?", fig: "a=5, b=9, h=4 cm", opts: ["28 cm²","56 cm²","14 cm²","36 cm²"], ans: 0, exp: "O = ½ × (5+9) × 4 = ½ × 56 = 28 cm²" },
  { q: "Een cirkel heeft diameter 8 cm. Wat is de omtrek? (π ≈ 3,14)", fig: "d = 8 cm → r = 4 cm", opts: ["25,12 cm","50,24 cm","16 cm","12,56 cm"], ans: 0, exp: "C = 2 × π × r = 2 × 3,14 × 4 = 25,12 cm" },
  { q: "Hoeveel liter past in een bak van 30 × 20 × 10 cm?", fig: "l=30, b=20, h=10 cm", opts: ["6 liter","60 liter","600 liter","0,6 liter"], ans: 0, exp: "V = 6000 cm³ = 6 dm³ = 6 liter" },
  { q: "Wat is de oppervlakte van een parallellogram met z=12 cm en h=7 cm?", fig: "z=12 cm, h=7 cm", opts: ["38 cm²","84 cm²","42 cm²","168 cm²"], ans: 1, exp: "O = z × h = 12 × 7 = 84 cm²" },
  { q: "Wat is het oppervlak van een kubus met z=5 cm?", fig: "z = 5 cm", opts: ["25 cm²","125 cm²","150 cm²","75 cm²"], ans: 2, exp: "O = 6 × z² = 6 × 25 = 150 cm²" },
];

const UNITS = {
  lengte: {
    label: "Lengte",
    tip: "Van kleine → grote eenheid: deel je. Van grote → kleine: vermenigvuldig je.",
    options: [
      { label: "km", val: 1e5 },
      { label: "m", val: 1e2 },
      { label: "dm", val: 10 },
      { label: "cm", val: 1 },
      { label: "mm", val: 0.1 },
    ],
    fromDef: 3, toDef: 1,
  },
  oppervlakte: {
    label: "Oppervlakte",
    tip: "Bij oppervlakte: elke stap = ×100 of ÷100 (niet ×10!)",
    options: [
      { label: "km²", val: 1e10 },
      { label: "ha", val: 1e8 },
      { label: "m²", val: 1e4 },
      { label: "dm²", val: 1e2 },
      { label: "cm²", val: 1 },
      { label: "mm²", val: 0.01 },
    ],
    fromDef: 2, toDef: 4,
  },
  inhoud: {
    label: "Inhoud / Volume",
    tip: "1 liter = 1 dm³ = 1000 cm³ = 1000 ml",
    options: [
      { label: "m³", val: 1e6 },
      { label: "dm³ (liter)", val: 1e3 },
      { label: "cm³ (ml)", val: 1 },
      { label: "mm³", val: 0.001 },
    ],
    fromDef: 1, toDef: 2,
  },
};

const S = {
  bg: "#0f1117", surf: "#1a1d27", surf2: "#22263a",
  y: "#f7c948", teal: "#4fd1c5", red: "#f87171", purple: "#a78bfa",
  text: "#e8eaf6", muted: "#8892b0", correct: "#34d399", wrong: "#f87171",
};

function Tag({ children, color = S.y }) {
  return (
    <span style={{ background: color, color: "#111", borderRadius: 100, padding: "3px 12px", fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>
      {children}
    </span>
  );
}

function Card({ children, style }) {
  return (
    <div style={{ background: S.surf, border: `1px solid ${S.surf2}`, borderRadius: 16, padding: 24, marginBottom: 16, ...style }}>
      {children}
    </div>
  );
}

function FormulaBox({ children, color = S.teal }) {
  return (
    <div style={{ background: S.surf2, borderLeft: `4px solid ${color}`, borderRadius: 8, padding: "12px 16px", fontFamily: "monospace", fontSize: 13, color, margin: "10px 0" }}>
      {children}
    </div>
  );
}

function TheorySection() {
  const [active, setActive] = useState("rechthoek");
  const s = SHAPES[active];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 12, marginBottom: 20 }}>
        {Object.entries(SHAPES).map(([k, sh]) => (
          <div key={k} onClick={() => setActive(k)}
            style={{ background: active === k ? `${sh.color}18` : S.surf2, border: `2px solid ${active === k ? sh.color : "transparent"}`, borderRadius: 12, padding: "14px 10px", textAlign: "center", cursor: "pointer", transition: "all .2s", transform: active === k ? "translateY(-3px)" : "none" }}>
            <div style={{ marginBottom: 8 }}>{sh.svg}</div>
            <div style={{ fontWeight: 800, fontSize: 13, color: active === k ? sh.color : S.text }}>{sh.name}</div>
            <div style={{ fontSize: 11, color: S.teal, fontFamily: "monospace", marginTop: 4 }}>{sh.formulas[0]}</div>
          </div>
        ))}
      </div>

      <Card>
        <div style={{ color: s.color, fontWeight: 800, fontSize: 16, marginBottom: 12 }}>{s.icon} {s.name}</div>
        <p style={{ color: S.muted, fontSize: 14, lineHeight: 1.8, marginBottom: 12 }}>{s.desc}</p>
        {s.formulas.map((f, i) => <FormulaBox key={i} color={s.color}>{f}</FormulaBox>)}
        <div style={{ background: S.surf2, borderRadius: 10, padding: "14px 16px", marginTop: 12 }}>
          <div style={{ fontSize: 11, color: S.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>📝 Voorbeeld</div>
          <pre style={{ color: S.text, fontSize: 13, fontFamily: "monospace", whiteSpace: "pre-wrap", margin: 0 }}>{s.example}</pre>
        </div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, color: S.y, marginBottom: 16 }}>💡 Omtrek vs Oppervlakte vs Inhoud</div>
        {[
          { title: "Omtrek (P)", color: S.y, text: "De totale lengte van de buitenkant van een figuur. Je telt alle zijden op. Eenheid: cm, m, km." },
          { title: "Oppervlakte (O)", color: S.teal, text: "De maat voor het vlak dat een figuur inneemt. Eenheid: cm², m², km²." },
          { title: "Inhoud / Volume (V)", color: S.red, text: "De hoeveelheid ruimte die een 3D-figuur inneemt. Eenheid: cm³, m³, liter (1 liter = 1 dm³)." },
        ].map(b => (
          <div key={b.title} style={{ borderLeft: `4px solid ${b.color}`, padding: "12px 16px", background: S.surf2, borderRadius: "0 8px 8px 0", marginBottom: 10 }}>
            <div style={{ color: b.color, fontWeight: 800, fontSize: 13, marginBottom: 4 }}>{b.title}</div>
            <div style={{ color: S.muted, fontSize: 13, lineHeight: 1.7 }}>{b.text}</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function CalcSection() {
  const [shape, setShape] = useState("rechthoek");
  const [vals, setVals] = useState({});
  const [result, setResult] = useState(null);
  const s = SHAPES[shape];

  const changeShape = (k) => { setShape(k); setVals({}); setResult(null); };

  const calculate = () => {
    const r = s.calc(vals);
    setResult(r);
  };

  return (
    <div>
      <Card>
        <div style={{ fontWeight: 800, color: S.y, marginBottom: 14 }}>🔷 Kies een figuur</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(SHAPES).map(([k, sh]) => (
            <button key={k} onClick={() => changeShape(k)}
              style={{ padding: "8px 16px", borderRadius: 100, border: `2px solid ${shape === k ? sh.color : S.surf2}`, background: shape === k ? `${sh.color}22` : "transparent", color: shape === k ? sh.color : S.muted, fontWeight: 800, fontSize: 13, cursor: "pointer", transition: "all .2s" }}>
              {sh.name}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, color: s.color, marginBottom: 6, fontSize: 15 }}>{s.name}</div>
        <div style={{ color: S.muted, fontSize: 13, marginBottom: 16 }}>{s.formulas.join("  |  ")}</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
          {s.inputs.map(inp => (
            <div key={inp.id} style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 110, flex: 1 }}>
              <label style={{ fontSize: 11, fontWeight: 800, color: S.muted, textTransform: "uppercase", letterSpacing: 1 }}>{inp.label} ({inp.unit})</label>
              <input type="number" value={vals[inp.id] || ""} onChange={e => setVals({ ...vals, [inp.id]: e.target.value })}
                placeholder="0" step="any" min="0"
                style={{ background: S.bg, border: `2px solid ${S.surf2}`, borderRadius: 8, color: S.text, fontFamily: "monospace", fontSize: 15, padding: "10px 12px", outline: "none", width: "100%" }}
              />
            </div>
          ))}
        </div>
        <button onClick={calculate}
          style={{ background: S.y, color: "#111", border: "none", borderRadius: 8, padding: "12px 28px", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
          Bereken ▶
        </button>

        {result && (
          <div style={{ marginTop: 20, background: `linear-gradient(135deg,${S.y}18,${S.teal}10)`, border: `1px solid ${S.y}44`, borderRadius: 12, padding: 20, animation: "pop .3s cubic-bezier(.34,1.56,.64,1)" }}>
            <div style={{ fontSize: 11, color: S.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Antwoord</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: S.y, fontFamily: "monospace", marginBottom: 14 }}>{result.answer}</div>
            <div style={{ fontSize: 11, color: S.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Stap voor stap</div>
            {result.lines.map((l, i) => (
              <div key={i} style={{ fontFamily: "monospace", fontSize: 13, color: l.startsWith("──") ? S.teal : l === "" ? S.muted : S.text, padding: "2px 0", borderBottom: l === "" ? `1px solid ${S.surf2}` : "none" }}>{l || " "}</div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function EenhedenSection() {
  const [states, setStates] = useState({
    lengte: { from: 3, to: 1, val: "1" },
    oppervlakte: { from: 2, to: 4, val: "1" },
    inhoud: { from: 1, to: 2, val: "1" },
  });

  const convert = (type) => {
    const st = states[type];
    const opts = UNITS[type].options;
    const fromV = opts[st.from].val;
    const toV = opts[st.to].val;
    const num = parseFloat(st.val) || 0;
    const result = (num * fromV / toV);
    const fmt = result === 0 ? "0" : result < 0.001 ? result.toExponential(3) : parseFloat(result.toFixed(6)).toString();
    return `${num} ${opts[st.from].label} = ${fmt} ${opts[st.to].label}`;
  };

  const update = (type, field, val) => setStates(s => ({ ...s, [type]: { ...s[type], [field]: val } }));

  return (
    <div>
      {Object.entries(UNITS).map(([type, unit]) => (
        <Card key={type}>
          <div style={{ fontWeight: 800, color: S.y, marginBottom: 16 }}>📏 {unit.label}-eenheden omrekenen</div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap", marginBottom: 14 }}>
            {[
              { label: "Waarde", content: (
                <input type="number" value={states[type].val} onChange={e => update(type, "val", e.target.value)}
                  style={{ background: S.bg, border: `2px solid ${S.surf2}`, borderRadius: 8, color: S.text, fontFamily: "monospace", fontSize: 15, padding: "10px 12px", width: 110, outline: "none" }} />
              )},
              { label: "Van", content: (
                <select value={states[type].from} onChange={e => update(type, "from", +e.target.value)}
                  style={{ background: S.surf2, border: `2px solid ${S.surf2}`, borderRadius: 8, color: S.text, padding: "10px 12px", fontSize: 14, outline: "none", cursor: "pointer" }}>
                  {unit.options.map((o, i) => <option key={i} value={i}>{o.label}</option>)}
                </select>
              )},
              { label: "→", content: null },
              { label: "Naar", content: (
                <select value={states[type].to} onChange={e => update(type, "to", +e.target.value)}
                  style={{ background: S.surf2, border: `2px solid ${S.surf2}`, borderRadius: 8, color: S.text, padding: "10px 12px", fontSize: 14, outline: "none", cursor: "pointer" }}>
                  {unit.options.map((o, i) => <option key={i} value={i}>{o.label}</option>)}
                </select>
              )},
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ fontSize: 11, color: item.label === "→" ? "transparent" : S.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{item.label}</div>
                {item.content || <div style={{ fontSize: 24, color: S.y, fontWeight: 900, paddingBottom: 8 }}>→</div>}
              </div>
            ))}
          </div>
          <FormulaBox color={S.teal}>{convert(type)}</FormulaBox>
          <div style={{ background: `${S.purple}18`, border: `1px solid ${S.purple}44`, borderRadius: 8, padding: "10px 14px", fontSize: 13, color: S.purple, marginTop: 10 }}>
            💡 {unit.tip}
          </div>
        </Card>
      ))}

      <Card>
        <div style={{ fontWeight: 800, color: S.y, marginBottom: 14 }}>📊 Omrekentabel Oppervlakte</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: "monospace" }}>
            <thead>
              <tr>{["km²","ha","m²","dm²","cm²","mm²"].map(h => (
                <th key={h} style={{ padding: "8px 12px", background: S.surf2, color: S.teal, textAlign: "center", borderRadius: 4 }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              <tr>{["1","100","10.000","1.000.000","100.000.000","10.000.000.000"].map((v, i) => (
                <td key={i} style={{ padding: "8px 12px", color: S.text, textAlign: "center", borderTop: `1px solid ${S.surf2}` }}>{v}</td>
              ))}</tr>
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 12, fontSize: 12, color: S.muted }}>Elke stap naar rechts = ×100 &nbsp;|&nbsp; Elke stap naar links = ÷100</div>
      </Card>
    </div>
  );
}

function QuizSection() {
  const [answers, setAnswers] = useState({});
  const correct = Object.entries(answers).filter(([i, a]) => a === QUIZ[+i].ans).length;
  const total = Object.keys(answers).length;

  const answer = (qi, choice) => {
    if (answers[qi] !== undefined) return;
    setAnswers(a => ({ ...a, [qi]: choice }));
  };

  const reset = () => setAnswers({});

  return (
    <div>
      <div style={{ background: S.surf, border: `1px solid ${S.surf2}`, borderRadius: 16, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        {[
          { num: correct, label: "Goed", color: S.correct },
          { num: total - correct, label: "Fout", color: S.wrong },
          { num: total > 0 ? Math.round(correct / total * 100) + "%" : "—", label: "Score", color: S.y },
          { num: `${total}/${QUIZ.length}`, label: "Beantwoord", color: S.teal },
        ].map(s => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 900, fontFamily: "monospace", color: s.color }}>{s.num}</div>
            <div style={{ fontSize: 11, color: S.muted, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
          </div>
        ))}
        <button onClick={reset} style={{ background: "transparent", border: `2px solid ${S.surf2}`, borderRadius: 100, color: S.muted, padding: "8px 20px", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>↺ Opnieuw</button>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
        {QUIZ.map((_, i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: answers[i] === undefined ? S.surf2 : answers[i] === QUIZ[i].ans ? S.correct : S.wrong, transition: "background .3s" }} />
        ))}
      </div>

      {QUIZ.map((q, qi) => {
        const answered = answers[qi] !== undefined;
        const chosen = answers[qi];
        const isCorrect = chosen === q.ans;
        return (
          <Card key={qi}>
            <Tag color={S.purple}>Vraag {qi + 1}</Tag>
            <div style={{ fontWeight: 700, fontSize: 15, margin: "12px 0", lineHeight: 1.6 }}>{q.q}</div>
            <div style={{ background: S.surf2, borderRadius: 8, padding: "10px 14px", fontFamily: "monospace", fontSize: 13, color: S.teal, marginBottom: 14 }}>📐 {q.fig}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {q.opts.map((opt, j) => {
                let bg = S.surf2, border = "transparent", color = S.text;
                if (answered) {
                  if (j === q.ans) { bg = `${S.correct}18`; border = S.correct; color = S.correct; }
                  else if (j === chosen && !isCorrect) { bg = `${S.wrong}18`; border = S.wrong; color = S.wrong; }
                }
                return (
                  <button key={j} onClick={() => answer(qi, j)} disabled={answered}
                    style={{ background: bg, border: `2px solid ${border}`, borderRadius: 10, color, padding: "12px 14px", fontWeight: 700, fontSize: 14, textAlign: "left", cursor: answered ? "default" : "pointer", transition: "all .2s" }}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div style={{ marginTop: 14, padding: "12px 16px", borderRadius: 8, background: isCorrect ? `${S.correct}18` : `${S.wrong}12`, color: isCorrect ? S.correct : S.wrong, fontWeight: 700, fontSize: 13 }}>
                {isCorrect ? "✅ Correct! " : "❌ Helaas! "}{q.exp}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

const TABS = [
  { id: "theorie", label: "📐 Theorie" },
  { id: "rekenmachine", label: "🧮 Rekenmachine" },
  { id: "eenheden", label: "📏 Eenheden" },
  { id: "quiz", label: "🎯 Quiz" },
];

export default function App() {
  const [tab, setTab] = useState("theorie");

  return (
    <div style={{ background: S.bg, minHeight: "100vh", color: S.text, fontFamily: "'Nunito', 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
        @keyframes pop { from { transform: scale(.92); opacity:0; } to { transform:scale(1); opacity:1; } }
        button:hover { opacity: .9; }
        select option { background: #22263a; }
      `}</style>

      <div style={{ textAlign: "center", padding: "40px 20px 28px" }}>
        <Tag>Moderne Wiskunde · 1B VWO</Tag>
        <h1 style={{ fontSize: "clamp(1.8rem,5vw,3rem)", fontWeight: 900, lineHeight: 1.1, margin: "14px 0 10px" }}>
          Hoofdstuk 10<br /><span style={{ color: S.y }}>Oppervlakte & Inhoud</span>
        </h1>
        <p style={{ color: S.muted, fontSize: 15, maxWidth: 500, margin: "0 auto" }}>
          Leer interactief: omtrek, oppervlakte, inhoud en eenheden omrekenen.
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 8, padding: "0 20px 28px" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: "10px 22px", borderRadius: 100, border: `2px solid ${tab === t.id ? S.y : S.surf2}`, background: tab === t.id ? S.y : "transparent", color: tab === t.id ? "#111" : S.muted, fontWeight: 800, fontSize: 14, cursor: "pointer", transition: "all .2s" }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 16px 60px" }}>
        <div style={{ marginBottom: 8 }}>
          <div style={{ color: S.muted, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>
            {TABS.find(t => t.id === tab)?.label}
          </div>
        </div>
        {tab === "theorie" && <TheorySection />}
        {tab === "rekenmachine" && <CalcSection />}
        {tab === "eenheden" && <EenhedenSection />}
        {tab === "quiz" && <QuizSection />}
      </div>
    </div>
  );
}
