import { useMemo } from "react";
import { useLocation } from "react-router-dom";

type Variant = "skyline" | "map" | "market" | "chat" | "deal" | "compare" | "checklist";

const ROUTES: Record<string, Variant> = {
  "/map": "map",
  "/market": "market",
  "/advanced": "market",
  "/assistant": "chat",
  "/negotiate": "deal",
  "/compare": "compare",
  "/checklist": "checklist",
  "/saved": "checklist",
};

const INK = "#B45309";
const NAVY = "#1E2A4A";

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

// Line-only city skyline along the bottom edge
function Skyline({ y = 900, opacity = 0.16 }: { y?: number; opacity?: number }) {
  const blocks = useMemo(() => {
    const r = rng(7);
    const out: { x: number; w: number; h: number; roof: number }[] = [];
    for (let x = 0; x < 1600; ) {
      const w = 50 + Math.round(r() * 70);
      out.push({ x, w, h: 90 + Math.round(r() * 260), roof: Math.floor(r() * 3) });
      x += w + 8 + Math.round(r() * 22);
    }
    return out;
  }, []);
  return (
    <g stroke={NAVY} strokeWidth={1.4} fill="none" opacity={opacity}>
      <line x1={0} y1={y} x2={1600} y2={y} />
      {blocks.map((b, i) => {
        const top = y - b.h;
        const wins = [];
        for (let wy = top + 18; wy < y - 24; wy += 26)
          for (let wx = b.x + 10; wx < b.x + b.w - 16; wx += 18) wins.push(<rect key={`${wx}-${wy}`} x={wx} y={wy} width={8} height={12} />);
        return (
          <g key={i}>
            <rect x={b.x} y={top} width={b.w} height={b.h} />
            {b.roof === 1 && <polyline points={`${b.x},${top} ${b.x + b.w / 2},${top - 26} ${b.x + b.w},${top}`} />}
            {b.roof === 2 && <line x1={b.x + b.w / 2} y1={top} x2={b.x + b.w / 2} y2={top - 34} />}
            <g stroke={INK} strokeWidth={1}>{wins}</g>
          </g>
        );
      })}
    </g>
  );
}

// Random street map drawn with lines only
function MapLines() {
  const roads = useMemo(() => {
    const r = rng(42);
    const paths: string[] = [];
    for (let i = 0; i < 9; i++) {
      const y = 60 + i * 100 + r() * 40;
      paths.push(`M -20 ${y} C 400 ${y + (r() - 0.5) * 160}, 1000 ${y + (r() - 0.5) * 160}, 1620 ${y + (r() - 0.5) * 80}`);
    }
    for (let i = 0; i < 12; i++) {
      const x = 40 + i * 135 + r() * 40;
      paths.push(`M ${x} -20 C ${x + (r() - 0.5) * 140} 300, ${x + (r() - 0.5) * 140} 600, ${x + (r() - 0.5) * 60} 920`);
    }
    return paths;
  }, []);
  return (
    <g fill="none">
      <g stroke={NAVY} strokeWidth={1.1} opacity={0.12}>{roads.map((d, i) => <path key={i} d={d} />)}</g>
      <path d="M -20 700 C 300 620, 520 820, 860 720 S 1400 600, 1620 680" stroke="#2563EB" strokeWidth={10} opacity={0.07} />
      <path d="M 200 -20 L 1500 920" stroke={INK} strokeWidth={3} strokeDasharray="14 10" opacity={0.14} />
      <circle cx={1250} cy={240} r={70} stroke={INK} strokeWidth={1.2} strokeDasharray="4 6" opacity={0.2} />
      {[[180, 260], [620, 140], [1080, 520], [1380, 780], [420, 640]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y} c -14 -18 -14 -34 0 -38 c 14 4 14 20 0 38 z`} stroke={INK} strokeWidth={1.4} opacity={0.3} />
      ))}
    </g>
  );
}

function Market() {
  const r = rng(11);
  const pts = Array.from({ length: 17 }, (_, i) => `${i * 100},${520 - i * 14 - r() * 90}`).join(" ");
  const pts2 = Array.from({ length: 17 }, (_, i) => `${i * 100},${620 - i * 8 - r() * 70}`).join(" ");
  return (
    <g fill="none">
      <g stroke={NAVY} strokeWidth={0.8} opacity={0.07}>
        {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 90} x2={1600} y2={i * 90} />)}
        {Array.from({ length: 17 }, (_, i) => <line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={900} />)}
      </g>
      <polyline points={pts} stroke={INK} strokeWidth={2} opacity={0.18} />
      <polyline points={pts2} stroke={NAVY} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.14} />
      <Skyline opacity={0.1} />
    </g>
  );
}

function Bubbles() {
  return (
    <g fill="none" stroke={INK} strokeWidth={1.4} opacity={0.18}>
      <path d="M 80 140 h 260 a 24 24 0 0 1 24 24 v 70 a 24 24 0 0 1 -24 24 h -200 l -40 34 v -34 h -20 a 24 24 0 0 1 -24 -24 v -70 a 24 24 0 0 1 24 -24 z" />
      <path d="M 1250 300 h 240 a 24 24 0 0 1 24 24 v 60 a 24 24 0 0 1 -24 24 h -20 v 34 l -40 -34 h -180 a 24 24 0 0 1 -24 -24 v -60 a 24 24 0 0 1 24 -24 z" />
      <path d="M 120 470 h 160 a 20 20 0 0 1 20 20 v 40 a 20 20 0 0 1 -20 20 h -120 l -30 26 v -26 h -10 a 20 20 0 0 1 -20 -20 v -40 a 20 20 0 0 1 20 -20 z" />
      <path d="M 1420 120 l 8 -22 l 8 22 l 22 8 l -22 8 l -8 22 l -8 -22 l -22 -8 z" />
    </g>
  );
}

function Tags() {
  return (
    <g fill="none" stroke={INK} strokeWidth={1.4} opacity={0.18}>
      <path d="M 90 180 h 150 l 40 40 l -40 40 h -150 z" /><circle cx={115} cy={220} r={8} />
      <path d="M 1300 260 h 170 l 40 40 l -40 40 h -170 z" /><circle cx={1325} cy={300} r={8} />
      <path d="M 1360 520 c 30 -30 80 -30 110 0 m -110 0 l 40 40 m 70 -40 l -40 40" />
    </g>
  );
}

function Compare() {
  return (
    <g fill="none" stroke={INK} strokeWidth={1.2} opacity={0.15}>
      {[120, 260, 1240, 1380].map((x, i) => <rect key={x} x={x} y={180 + i * 30} width={100} height={260 - i * 20} rx={10} />)}
      <path d="M 700 120 v 60 M 900 120 v 60 M 700 150 h 200" strokeDasharray="5 6" />
    </g>
  );
}

function Checks() {
  return (
    <g fill="none" stroke={INK} strokeWidth={1.4} opacity={0.18}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={90} y={160 + i * 70} width={28} height={28} rx={6} />
          {i < 3 && <polyline points={`${96},${174 + i * 70} ${103},${181 + i * 70} ${113},${166 + i * 70}`} />}
          <line x1={134} y1={174 + i * 70} x2={300} y2={174 + i * 70} />
        </g>
      ))}
      <path d="M 1340 160 h 140 v 200 h -140 z M 1370 140 h 80 v 30 h -80 z" />
    </g>
  );
}

const ART: Record<Variant, () => React.ReactElement> = {
  skyline: () => <Skyline />,
  map: () => <MapLines />,
  market: () => <Market />,
  chat: () => <><Bubbles /><Skyline opacity={0.1} /></>,
  deal: () => <><Tags /><Skyline opacity={0.1} /></>,
  compare: () => <><Compare /><Skyline opacity={0.1} /></>,
  checklist: () => <><Checks /><Skyline opacity={0.1} /></>,
};

export function PageBackdrop() {
  const { pathname } = useLocation();
  const Art = ART[ROUTES[pathname] ?? "skyline"];
  return (
    <svg className="bz-backdrop" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden data-testid="page-backdrop">
      <Art />
    </svg>
  );
}
