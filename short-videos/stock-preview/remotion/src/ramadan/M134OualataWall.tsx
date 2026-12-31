import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dinding Oualata, Mauritania: motif kapur putih melukis dirinya di sekeliling pintu pada tanah merah, bayang pelepah kurma bergerak. */
const DX = 1290, DW = 150, DT = 380, DB = 930;
const r = mulberry32(64);
type P = {d: string; o: number; l: number; w: number; f?: string};
const PS: P[] = [];
const wob = (x: number, y: number, k = 3): [number, number] => [x + (r() - 0.5) * k, y + (r() - 0.5) * k];
const poly = (pts: [number, number][], close = false) => { let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`; for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; } const e = pts[pts.length - 1]; return d + `L${e[0].toFixed(1)} ${e[1].toFixed(1)}` + (close ? 'Z' : ''); };
const circ = (x: number, y: number, R: number) => poly(Array.from({length: 26}, (_, i) => { const a = -Math.PI / 2 + (i / 24) * TAU; return wob(x + Math.cos(a) * R, y + Math.sin(a) * R, 2.4); }));
const add = (d: string, o: number, l: number, w: number, f?: string) => PS.push({d, o, l, w, f});
// bingkai pintu berlapis
const frame = (m: number) => poly([[DX - DW - m, DB], [DX - DW - m, 700], [DX - DW - m, DT + 60], [DX - DW - m, DT - m], [DX - DW - m + 8, DT - m], [DX, DT - m - 2], [DX + DW + m - 8, DT - m], [DX + DW + m, DT - m], [DX + DW + m, DT + 60], [DX + DW + m, 700], [DX + DW + m, DB]] as [number, number][]);
add(frame(22), 0, 0.16, 11); add(frame(108), 0.04, 0.17, 9); add(frame(124), 0.07, 0.17, 5);
// rantai motif dalam jalur bingkai
const track: [number, number, number][] = [];
for (let y = DB - 42; y > DT; y -= 86) track.push([DX - DW - 65, y, 0]); for (let x = DX - DW - 65; x <= DX + DW + 70; x += 86) track.push([x, DT - 65, 1]); for (let y = DT + 24; y < DB - 20; y += 86) track.push([DX + DW + 65, y, 2]);
track.forEach(([x, y], i) => { const o = 0.12 + (i / track.length) * 0.3; add(circ(x, y, 32), o, 0.05, 7); if (i % 2) { add(`M${x - 21} ${y}Q${x} ${y - 5} ${x + 21} ${y}M${x} ${y - 21}Q${x + 4} ${y} ${x} ${y + 21}`, o + 0.03, 0.03, 7); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => add(`M${x + a * 13} ${y + b * 13}l${a * 2} ${b * 2}`, o + 0.05, 0.01, 8)); } else { add(circ(x, y, 15), o + 0.03, 0.03, 6); add(`M${x - 1} ${y}l2 1`, o + 0.05, 0.01, 11); } });
// medali besar atas pintu
const MY = 168; add(circ(DX, MY, 104), 0.4, 0.08, 9); add(circ(DX, MY, 88), 0.42, 0.08, 5); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8, c = Math.cos(a), s = Math.sin(a), n = 0.36; add(`M${DX + c * 20} ${MY + s * 20}Q${DX + Math.cos(a - n) * 58} ${MY + Math.sin(a - n) * 58} ${DX + c * 80} ${MY + s * 80}Q${DX + Math.cos(a + n) * 58} ${MY + Math.sin(a + n) * 58} ${DX + c * 20} ${MY + s * 20}`, 0.46 + i * 0.008, 0.05, 6); } add(circ(DX, MY, 15), 0.5, 0.03, 8);
// sulur ke sisi atas
for (const s of [-1, 1]) { add(poly(Array.from({length: 22}, (_, i) => { const k = i / 21; return wob(DX + s * (116 + k * 250), MY + 30 * Math.sin(k * 9), 2); })), 0.45, 0.09, 8); for (let i = 0; i < 6; i++) { const k = (i + 0.4) / 6, x = DX + s * (116 + k * 250), y = MY + 30 * Math.sin(k * 9), q = i % 2 ? 1 : -1; add(`M${x} ${y}Q${x + s * 4} ${y + q * 34} ${x + s * 30} ${y + q * 40}Q${x + s * 28} ${y + q * 14} ${x} ${y}`, 0.48 + i * 0.012, 0.03, 6); } }
// medali sisi kiri + kanan
for (const [x, y, q] of [[905, 560, 1], [1676, 560, 1], [905, 800, 0.72], [1676, 800, 0.72]]) { add(circ(x, y, 86 * q), 0.34, 0.07, 8); add(circ(x, y, 70 * q), 0.36, 0.06, 4); add(`M${x - 62 * q} ${y}Q${x} ${y - 50 * q} ${x + 62 * q} ${y}Q${x} ${y + 50 * q} ${x - 62 * q} ${y}`, 0.39, 0.05, 6); add(`M${x} ${y - 62 * q}Q${x - 50 * q} ${y} ${x} ${y + 62 * q}Q${x + 50 * q} ${y} ${x} ${y - 62 * q}`, 0.41, 0.05, 6); add(circ(x, y, 13 * q), 0.45, 0.02, 8); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + TAU / 8; add(`M${x + Math.cos(a) * 46 * q} ${y + Math.sin(a) * 46 * q}l2 1`, 0.46, 0.01, 12 * q); } }
const PIT = Array.from({length: 260}, () => { const x = r() * W, y = r() * 940, q = 8 + r() * 46; return {d: `M${x.toFixed(0)} ${y.toFixed(0)}q${(q / 2).toFixed(0)} ${(-4 + r() * 8).toFixed(0)} ${q.toFixed(0)} ${(r() * 6 - 3).toFixed(0)}`, k: r(), w: 2 + r() * 5}; });
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export const M134OualataWall: React.FC = () => {
  const t = (useT() + 0.62) % 1, g = t / 0.98;
  const ed = 1 - ss((t - 0.88) / 0.1);
  const palm = wave(t, 1) * 26, pr = wave(t, 2, 0.1) * 2.4;
  return (
    <AbsoluteFill style={{background: '#b5472c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d2633c" /><stop offset="0.5" stopColor="#b9492d" /><stop offset="1" stopColor="#8a2f22" /></linearGradient>
          <linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b4326" /><stop offset="0.5" stopColor="#8a5a34" /><stop offset="1" stopColor="#4a2b18" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9b880" /><stop offset="1" stopColor="#b87a4a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {PIT.map((p, i) => <path key={i} d={p.d} stroke={p.k > 0.5 ? '#ffab7c' : '#5f1a14'} strokeWidth={p.w} strokeLinecap="round" fill="none" opacity={0.16} />)}
        <path d="M0 936H1920V1080H0Z" fill="url(#gd)" /><path d="M0 930Q480 924 960 932T1920 928V944H0Z" fill="#7a2a1e" opacity={0.5} />
        {/* ceruk + pintu */}
        <path d={`M${DX - DW} ${DB + 6}V${DT}H${DX + DW}V${DB + 6}Z`} fill="#3a1610" /><path d={`M${DX - DW + 24} ${DB + 4}V${DT + 26}H${DX + DW}V${DB + 4}Z`} fill="url(#dr)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${DX - DW + 24 + i * 46} ${DT + 26}V${DB + 4}`} stroke="#2e170b" strokeWidth={4} opacity={0.7} />)}{[470, 640, 820].map((y) => <g key={y}><rect x={DX - DW + 30} y={y} width={DW * 2 - 36} height={26} fill="#5a351c" /><rect x={DX - DW + 30} y={y} width={DW * 2 - 36} height={5} fill="#c08a58" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={DX - DW + 48 + i * 46} cy={y + 14} r={7} fill="#e2b45c" stroke="#5a3a14" strokeWidth={2} />)}</g>)}
        <circle cx={DX + 84} cy={730} r={20} fill="none" stroke="#e2b45c" strokeWidth={7} /><path d={`M${DX - DW} ${DB + 6}V${DT}H${DX + DW}V${DT + 26}H${DX - DW + 24}V${DB + 6}Z`} fill="#1d0a08" opacity={0.75} />
        {/* lukisan kapur */}
        <g opacity={ed} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {PS.map((p, i) => { const k = ss((g - 0.03 - p.o * 0.98) / p.l); return k > 0.001 ? <g key={i}><path d={p.d} pathLength={100} stroke="#6d2015" strokeOpacity={0.45} strokeWidth={p.w + 1} strokeDasharray={k >= 1 ? undefined : `${k * 100} 300`} transform="translate(2.5 3)" /><path d={p.d} pathLength={100} stroke="#fff6e4" strokeWidth={p.w} strokeDasharray={k >= 1 ? undefined : `${k * 100} 300`} /></g> : null; })}
          <g stroke="#e8c9a8" strokeWidth={1.4} opacity={0.35}>{PS.filter((p) => p.l > 0.06).map((p, i) => { const k = ss((g - 0.03 - p.o * 0.98) / p.l); return k > 0.99 ? <path key={i} d={p.d} strokeDasharray="22 9 6 14" transform="translate(-1.5 1.5)" /> : null; })}</g>
        </g>
        {/* balang + mangkuk kapur */}
        <g transform="translate(1010 990)"><ellipse cx={26} cy={18} rx={88} ry={15} fill="#5a2a18" opacity={0.45} /><path d="M-62 -14C-60 20 60 20 62 -14Z" fill="#8a4a2c" /><ellipse cy={-14} rx={62} ry={17} fill="#c98a5c" /><ellipse cy={-13} rx={51} ry={12} fill="#fff6e4" /><path d={`M8 -14L78 -${66}`} stroke="#6b4326" strokeWidth={9} strokeLinecap="round" /><path d="M-6 -6L16 -24" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>
        <g transform="translate(1600 1010)"><ellipse cx={34} cy={6} rx={92} ry={16} fill="#5a2a18" opacity={0.45} /><path d="M-36 6C-86 -40 -70 -110 -24 -124V-146H24V-124C70 -110 86 -40 36 6Z" fill="#d99a64" /><path d="M10 6C70 -30 62 -100 20 -124H24C70 -110 86 -40 36 6Z" fill="#8f5530" opacity={0.6} /><ellipse cy={-146} rx={28} ry={8} fill="#5a2f1a" /><path d="M-66 -62Q0 -42 66 -62M-68 -48Q0 -28 68 -48" stroke="#fff6e4" strokeWidth={5} fill="none" /></g>
        {/* bayang pelepah kurma */}
        <g transform={`translate(${-40 + palm * 0.5} ${-60}) rotate(${18 + pr})`} fill="#3f0f14" opacity={0.36}>{[0, 1, 2].map((q) => <g key={q} transform={`translate(${q * 150} ${q * -30}) rotate(${q * 21 + wave(t, 2, q * 0.2) * 1.6})`}><path d="M0 0Q340 90 760 60L758 68Q340 104 0 14Z" />{Array.from({length: 24}, (_, i) => { const x = 60 + i * 28, y = 24 + 60 * Math.sin((i / 24) * 2.1), L = 170 * Math.sin(((i + 4) / 29) * Math.PI) ** 0.7; return <path key={i} d={`M${x} ${y}Q${x + L * 0.6} ${y - L * 0.32} ${x + L * 0.86} ${y - L * 0.86}Q${x + L * 0.42} ${y - L * 0.5} ${x - 9} ${y}ZM${x} ${y + 6}Q${x + L * 0.62} ${y + L * 0.3} ${x + L * 0.9} ${y + L * 0.8}Q${x + L * 0.42} ${y + L * 0.46} ${x - 9} ${y + 6}Z`} />; })}</g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
