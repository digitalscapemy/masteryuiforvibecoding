import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan gulung dakwat: masjid berbumbung pagoda di tebing pain, kabus mengalir, bangau terbang. */
const INK = '#1d2126', RED = '#b8352a';
type V = [number, number];
// sapuan berus: poligon lebar berubah dengan tepi kasar
const brush = (p: V[], w: (u: number) => number, seed: number, rough = 0.16) => { const r = mulberry32(seed), n = p.length - 1, a: string[] = [], b: string[] = [], N = Math.max(12, n * 9); const at = (u: number): V => { const q = u * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, P = (k: number) => p[Math.max(0, Math.min(n, k))], c = (k: 0 | 1) => { const [p0, p1, p2, p3] = [P(i - 1)[k], P(i)[k], P(i + 1)[k], P(i + 2)[k]]; return 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f); }; return [c(0), c(1)]; }; for (let i = 0; i <= N; i++) { const u = i / N, q = at(u), e = at(Math.min(1, u + 0.01)), s = at(Math.max(0, u - 0.01)), dx = e[0] - s[0], dy = e[1] - s[1], l = Math.hypot(dx, dy) || 1, k = w(u); const k1 = k * (1 + (r() - 0.5) * rough * 2), k2 = k * (1 + (r() - 0.5) * rough * 2); a.push(`${(q[0] - dy / l * k1).toFixed(1)} ${(q[1] + dx / l * k1).toFixed(1)}`); b.unshift(`${(q[0] + dy / l * k2).toFixed(1)} ${(q[1] - dx / l * k2).toFixed(1)}`); } return `M${a.join('L')}L${b.join('L')}Z`; };
const mount = (seed: number, y: number, h: number, pk: V[]) => { const r = mulberry32(seed); let d = `M-20 ${y + 400}`; let prev: V = [-20, y]; for (const p of [...pk, [W + 20, y] as V]) { for (let k = 1; k <= 10; k++) { const u = k / 10; d += `L${(prev[0] + (p[0] - prev[0]) * u + (r() - 0.5) * 12).toFixed(1)} ${(prev[1] + (p[1] - prev[1]) * u + (r() - 0.5) * h * 0.08 - Math.sin(Math.PI * u) * h * 0.05).toFixed(1)}`; } prev = p; } return d + `L${W + 20} ${y + 400}Z`; };
const M1 = mount(3, 640, 260, [[160, 470], [330, 560], [560, 330], [700, 470], [900, 560], [1200, 480], [1500, 380], [1700, 500]]), M2 = mount(6, 700, 220, [[240, 610], [470, 500], [640, 610], [1000, 660], [1340, 560], [1620, 610]]);
const CUN = (() => { const r = mulberry32(12); return Array.from({length: 70}, () => { const x = 60 + r() * 880, y = 770 + r() * 270, l = 40 + r() * 110; return brush([[x, y], [x + l * 0.5, y + l * 0.35 * r()], [x + l, y + l * 0.6]], (u) => (2 + 9 * r()) * Math.sin(Math.PI * Math.min(1, u + 0.06)), Math.floor(r() * 999), 0.4); }); })();
const FIB = (() => { const r = mulberry32(22); return Array.from({length: 420}, () => ({x: r() * W, y: r() * H, l: 12 + r() * 50, a: r() * 3, o: 0.08 + r() * 0.16})); })();
// bumbung melentik: separuh lebar, y, tinggi
const roof = (hw: number, y: number, h: number, tw: number) => `M${-tw} ${y - h}C${-tw - 6} ${y - h * 0.45} ${-hw * 0.62} ${y - h * 0.1} ${-hw} ${y - h * 0.24}C${-hw * 0.72} ${y + 14} ${-hw * 0.3} ${y + 10} 0 ${y + 10}C${hw * 0.3} ${y + 10} ${hw * 0.72} ${y + 14} ${hw} ${y - h * 0.24}C${hw * 0.62} ${y - h * 0.1} ${tw + 6} ${y - h * 0.45} ${tw} ${y - h}Z`;
const RF: [number, number, number, number][] = [[250, -150, 96, 128], [196, -276, 92, 98], [146, -396, 100, 22]];

const Pine: React.FC<{x: number; y: number; s: number; t: number; f?: number; ph: number}> = ({x, y, s, t, f = 1, ph}) => {
  const sw = 3 * wave(t, 1, ph);
  return <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><path d={brush([[0, 0], [-14, -90], [22, -180], [6, -270], [60, -360]], (u) => 17 * (1 - u * 0.8), 5, 0.3)} fill={INK} opacity={0.88} />
    {[[-14, -110, -140, -150], [20, -170, 150, -210], [8, -250, -110, -300], [50, -340, 160, -380], [56, -356, -20, -420]].map(([a, b, c, d], i) => <g key={i} transform={`rotate(${sw * (0.4 + i * 0.16)} ${a} ${b})`}><path d={brush([[a, b], [(a + c) / 2, (b + d) / 2 + 12], [c, d]], (u) => 7 * (1 - u * 0.7), i + 9, 0.3)} fill={INK} opacity={0.85} />{[0.4, 0.7, 1].map((u, k) => { const px = a + (c - a) * u, py = b + (d - b) * u - 6; return <g key={k}><ellipse cx={px} cy={py - 6} rx={58} ry={24} fill="#3d5a50" opacity={0.3} />{Array.from({length: 19}, (_, j) => { const q = Math.PI * (1.02 + (j / 18) * 0.96), l = 40 + ((j * 7) % 5) * 5; return <path key={j} d={`M${px} ${py + 4}L${(px + Math.cos(q) * l * 1.35).toFixed(1)} ${(py + 4 + Math.sin(q) * l * 0.8).toFixed(1)}`} stroke={INK} strokeWidth={2.6} opacity={0.75} strokeLinecap="round" />; })}</g>; })}</g>)}
  </g>;
};
const Crane: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => {
  const w = 74 * f, tip = 96 * f + 10;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-10 -4C-30 ${-w * 0.5} -46 ${-w} -86 ${-tip}C-40 ${-tip * 0.9} 20 ${-w * 0.7} 30 -4Z`} fill="#fdfaf0" stroke={INK} strokeWidth={2.4} opacity={0.9} /><path d={`M-86 ${-tip}L-60 ${-tip * 0.86 + 12}L-66 ${-tip * 0.6 + 8}L-40 ${-w * 0.7 + 10}`} stroke={INK} strokeWidth={9} fill="none" strokeLinejoin="round" />
    <path d="M-46 6C-20 -12 24 -12 52 -4C76 2 96 -8 118 -14C100 6 70 14 44 12C10 20 -24 16 -46 6Z" fill="#fdfaf0" stroke={INK} strokeWidth={2.6} /><path d="M118 -14L146 -14L118 -8Z" fill={INK} /><circle cx={112} cy={-13} r={5.5} fill={RED} /><path d="M66 6C84 4 96 -4 108 -8" stroke={INK} strokeWidth={5} fill="none" /><path d="M-44 6L-108 20M-42 9L-104 27" stroke={INK} strokeWidth={3} /><path d="M-46 6L-74 0L-62 12Z" fill={INK} />
    <path d={`M-4 -2C-6 ${-w * 0.42} -10 ${-w * 0.8} -30 ${-tip * 0.94}C14 ${-tip * 0.7} 46 ${-w * 0.4} 40 -2Z`} fill="#fff" stroke={INK} strokeWidth={2.6} /><path d={`M-30 ${-tip * 0.94}L-14 ${-tip * 0.74}L-16 ${-tip * 0.52}`} stroke={INK} strokeWidth={8} fill="none" />
  </g>;
};
export const M037PagodaMosque: React.FC = () => {
  const t = useT();
  const mist = (y: number, k: number, h: number, o: number) => <g opacity={o}>{[0, 1].map((c) => <g key={c} transform={`translate(${(((k * t) % 1 + 1) % 1) * W - c * W} ${y})`}>{[0.06, 0.28, 0.52, 0.76].map((u, i) => <ellipse key={i} cx={u * W + 120} cy={(i % 2) * h * 0.5} rx={330} ry={h} fill="url(#ms)" />)}</g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#efe4c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6eed8" /><stop offset="1" stopColor="#e4d3ab" /></linearGradient>
          <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f8288" stopOpacity="0.75" /><stop offset="0.6" stopColor="#8f9d9c" stopOpacity="0.1" /></linearGradient><linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38474c" stopOpacity="0.8" /><stop offset="0.55" stopColor="#6d7d7c" stopOpacity="0.08" /></linearGradient>
          <radialGradient id="ms"><stop offset="0" stopColor="#f6eed8" stopOpacity="0.95" /><stop offset="0.6" stopColor="#f6eed8" stopOpacity="0.55" /><stop offset="1" stopColor="#f6eed8" stopOpacity="0" /></radialGradient>
          <linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58615f" /><stop offset="1" stopColor="#20262a" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5a5c" /><stop offset="1" stopColor="#1a2024" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        <circle cx={1270} cy={290} r={104} fill={RED} opacity={0.88} /><circle cx={1264} cy={284} r={96} fill="#d2553f" opacity={0.5} />
        <path d={M1} fill="url(#m1)" />{mist(600, 1, 60, 0.9)}<path d={M2} fill="url(#m2)" />{mist(720, -1, 74, 1)}
        {/* sungai: garis halus */}
        {Array.from({length: 16}, (_, i) => { const y = 850 + i * 14, x = 900 + ((i * 211) % 800); return <path key={i} d={`M${x + 40 * wave(t, 1, i * 0.13)} ${y}q60 -9 130 0t120 0`} stroke={INK} strokeWidth={2.4} fill="none" opacity={0.28} strokeLinecap="round" />; })}
        <g transform={`translate(${1400 + 60 * wave(t, 1)} ${930 + 4 * wave(t, 2)})`}><path d="M-90 -6C-50 16 60 16 96 -10C80 26 -60 30 -90 -6Z" fill={INK} opacity={0.85} /><path d="M-34 0C-30 -40 30 -40 36 0Z" fill="#6a5a40" stroke={INK} strokeWidth={4} /><path d="M-70 30C-20 38 40 38 84 28" stroke={INK} strokeWidth={3} opacity={0.35} fill="none" /></g>
        {/* tebing */}
        <path d={brush([[-60, 960], [160, 900], [420, 872], [700, 880], [900, 960], [1010, 1080]], (u) => 74 + 60 * u, 41, 0.12)} fill="url(#rk)" opacity={0.92} /><path d="M-20 900L200 850L520 800L800 830L960 930L1040 1100H-20Z" fill="#7b8580" opacity={0.6} />{CUN.map((d, i) => <path key={i} d={d} fill={INK} opacity={0.34} />)}
        <Pine x={170} y={890} s={1.12} t={t} ph={0.1} /><Pine x={880} y={900} s={0.72} t={t} ph={0.5} />
        {/* masjid pagoda */}
        <g transform="translate(540 846) scale(1.16)">
          <path d="M-280 10H280L300 34H-300Z" fill="#8b9490" stroke={INK} strokeWidth={5} /><path d="M-60 34H60L84 74H-84Z" fill="#a9afa6" stroke={INK} strokeWidth={4} />{[44, 54, 64].map((y) => <path key={y} d={`M${-64 - (y - 34) * 0.5} ${y}H${64 + (y - 34) * 0.5}`} stroke={INK} strokeWidth={3} />)}
          <path d="M-206 10V-142H206V10Z" fill="#ece0c0" stroke={INK} strokeWidth={5} />{[-200, -122, -52, 52, 122, 200].map((x) => <path key={x} d={`M${x - 8} 10V-140H${x + 8}V10Z`} fill={RED} stroke={INK} strokeWidth={3} />)}
          <path d="M-36 10V-70C-36 -108 -10 -112 0 -128C10 -112 36 -108 36 -70V10Z" fill={INK} /><path d="M-26 10V-66C-26 -96 -8 -100 0 -112C8 -100 26 -96 26 -66V10Z" fill="#ffd98f" opacity={0.75 + 0.2 * wave(t, 2)} />
          {[-161, -87, 87, 161].map((x, i) => <g key={x}><circle cx={x} cy={-72} r={24} fill="#ffe2a4" stroke={INK} strokeWidth={5} opacity={0.75 + 0.25 * wave(t, 2, i * 0.2)} /><path d={`M${x - 24} -72H${x + 24}M${x} -96V-48M${x - 17} -89L${x + 17} -55M${x + 17} -89L${x - 17} -55`} stroke={INK} strokeWidth={2.6} /></g>)}
          <path d="M-128 -238V-272H128V-238Z" fill={RED} stroke={INK} strokeWidth={4} /><path d="M-98 -362V-390H98V-362Z" fill={RED} stroke={INK} strokeWidth={4} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-112 + i * 28} -262v16M${-84 + i * 21} -384v14`} stroke="#ffe2a4" strokeWidth={6} />)}
          {RF.map(([hw, y, h, tw], i) => <g key={i}><path d={roof(hw, y, h, tw)} fill="url(#rf)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />{Array.from({length: 15}, (_, k) => { const u = (k / 14) * 2 - 1; return <path key={k} d={`M${u * tw} ${y - h + 4}C${u * tw * 1.1} ${y - h * 0.5} ${u * hw * 0.6} ${y - h * 0.16} ${u * hw * 0.9} ${y - 6 - Math.abs(u) ** 3 * h * 0.18}`} stroke="#9fb0ae" strokeWidth={2.4} fill="none" opacity={0.55} />; })}{[-1, 1].map((s) => <g key={s} transform={`translate(${s * hw * 0.93} ${y - h * 0.14}) rotate(${9 * wave(t, 2, i * 0.2 + s * 0.1)})`}><path d="M0 0V14" stroke={INK} strokeWidth={3} /><path d="M-8 30C-8 16 8 16 8 30L11 34H-11Z" fill="#c9963c" stroke={INK} strokeWidth={2} /></g>)}</g>)}
          <path d="M-13 -494C-24 -508 -14 -524 0 -540C14 -524 24 -508 13 -494Z" fill="#c9963c" stroke={INK} strokeWidth={4} /><path d="M0 -540V-562" stroke={INK} strokeWidth={5} /><path d="M7 -594A17 17 0 1 0 15 -570A13.5 13.5 0 1 1 7 -594Z" fill="#c9963c" stroke={INK} strokeWidth={2.4} />
        </g>
        {mist(985, 1, 70, 0.95)}
        {/* bangau melintas dari kiri ke kanan */}
        {[[0, 330, 0.95], [0.08, 410, 0.74], [0.15, 300, 0.62], [0.55, 480, 0.5]].map(([p, y, s], i) => { const u = (t + p + 0.34) % 1; return <Crane key={i} x={-160 + u * (W + 320)} y={y + 40 * Math.sin(TAU * u) - 60 * u} s={s} f={0.35 + 0.65 * Math.sin(TAU * (t * 6 + i * 0.27))} />; })}
        {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l * 0.4}`} stroke="#a98f5c" strokeWidth={1.4} opacity={f.o} />)}
        {/* brokat atas bawah */}
        {[0, H - 40].map((y) => <g key={y}><rect y={y} width={W} height={40} fill="#28434a" /><path d={Array.from({length: 49}, (_, i) => `M${i * 40} ${y + 20}l20 -12l20 12l-20 12Z`).join('')} fill="none" stroke="#c9963c" strokeWidth={2.6} opacity={0.8} /><rect y={y ? y - 6 : 40} width={W} height={6} fill="#c9963c" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
