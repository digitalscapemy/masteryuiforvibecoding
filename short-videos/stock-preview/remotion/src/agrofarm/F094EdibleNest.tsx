import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sarang walit pada papan gelap: helaian gading teranyam satu demi satu membentuk mangkuk, cahaya mengalir pada benang. */
const r = mulberry32(94), CX = 960, TY = 380;
type S = {d: string; w: number; c: string; ph: number; o: number; live: boolean; k: number};
/** Benang mangkuk: dari titik lekat kiri ke kanan, melendut; v = kedalaman 0 (bibir) → 1 (dasar). */
const strand = (v: number, back: boolean) => {
  const w = 396 - v * v * 130 + (r() - 0.5) * 30, sag = back ? 36 + v * 90 : 60 + v * 330, x0 = CX - w + (r() - 0.5) * 24, x1 = CX + w + (r() - 0.5) * 24, y0 = TY + v * 70 - 10 + (r() - 0.5) * 24, y1 = TY + v * 70 - 10 + (r() - 0.5) * 24;
  let d = `M${x0.toFixed(1)} ${y0.toFixed(1)}`; const n = 9; let px = x0, py = y0;
  for (let i = 1; i <= n; i++) { const u = i / n, b = Math.pow(Math.sin(u * Math.PI), 0.5), x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + sag * b + (r() - 0.5) * 26 * Math.sin(u * Math.PI); d += `Q${((px + x) / 2 + (r() - 0.5) * 26).toFixed(1)} ${((py + y) / 2 + (r() - 0.5) * 26 + (i < n / 2 ? 9 : -9) * 0.4).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; px = x; py = y; }
  return d;
};
const COL = ['#fff9e8', '#f4e6c6', '#e6cf9f', '#fffdf5', '#d9bd86'];
const BACK: S[] = Array.from({length: 70}, (_, i) => ({d: strand(i / 70, true), w: 2 + r() * 7, c: ['#a98a58', '#c4a673', '#8a6d42'][i % 3], ph: r(), o: 0.5 + r() * 0.4, live: false, k: 1}));
const FRONT: S[] = Array.from({length: 250}, (_, i) => ({d: strand(0.02 + (i % 125) / 125, false), w: 1.6 + r() * 7, c: COL[Math.floor(r() * 5)], ph: r(), o: 0.45 + r() * 0.5, live: r() > 0.6, k: 1 + Math.floor(r() * 2)}));
const FOOT = [-1, 1].flatMap((s) => Array.from({length: 34}, () => { const y = TY - 110 + r() * 300, x = CX + s * (372 + r() * 40); return {d: `M${CX + s * (430 + r() * 80)} ${y - 50 + r() * 60}Q${x + s * 26} ${y} ${x - s * (20 + r() * 60)} ${y + 40 + r() * 60}`, w: 3 + r() * 9, c: COL[Math.floor(r() * 5)], o: 0.5 + r() * 0.5}; }));
const GRN = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, l: 90 + r() * 420, w: 1.5 + r() * 5, b: (r() - 0.5) * 24, c: r() > 0.6 ? '#8a5f3c' : '#160b07', o: 0.2 + r() * 0.4}));

export const F094EdibleNest: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2a1a12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5d3c26" /><stop offset="0.5" stopColor="#3b2417" /><stop offset="1" stopColor="#170c08" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5236" /><stop offset="0.75" stopColor="#4a2e1d" /><stop offset="1" stopColor="#1d100a" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe9b8" stopOpacity="0.6" /><stop offset="0.5" stopColor="#ffcf86" stopOpacity="0.2" /><stop offset="1" stopColor="#ffcf86" stopOpacity="0" /></radialGradient>
          <radialGradient id="in" cx="0.5" cy="0.1" r="0.9"><stop offset="0" stopColor="#4a3018" /><stop offset="1" stopColor="#b8935c" /></radialGradient>
          <radialGradient id="cu" cx="0.42" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffaf0" stopOpacity="0.95" /><stop offset="0.6" stopColor="#ecd8ae" stopOpacity="0.9" /><stop offset="1" stopColor="#b08a52" stopOpacity="0.85" /></radialGradient>
          <radialGradient id="eg" cx="0.38" cy="0.28" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f3e8d6" /><stop offset="1" stopColor="#b79f7e" /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.46" r="0.72"><stop offset="0.4" stopColor="#0c0503" stopOpacity="0" /><stop offset="1" stopColor="#0c0503" stopOpacity="0.8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {[0, 1, 2, 3].map((i) => <rect key={i} y={i * 290 + 20} width={W} height={7} fill="#0c0503" opacity={0.75} />)}{GRN.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.l / 2} ${g.b} ${g.l} 0`} stroke={g.c} strokeWidth={g.w} opacity={g.o} fill="none" />)}
        <rect y={-10} width={W} height={190} fill="url(#bm)" /><rect y={176} width={W} height={30} fill="#0c0503" opacity={0.45} />{[30, 66, 98, 134].map((y, i) => <path key={y} d={`M-10 ${y}C500 ${y - 14} 1100 ${y + 18} 1940 ${y - 6 + i * 3}`} stroke="#241309" strokeWidth={3} opacity={0.5} fill="none" />)}
        <ellipse cx={CX} cy={560} rx={900} ry={520} fill="url(#gl)" opacity={0.75 + 0.1 * wave(t, 1)} />
        <path d={`M${CX - 420} ${TY + 10}C${CX - 380} ${TY + 470} ${CX + 380} ${TY + 470} ${CX + 420} ${TY + 10}Z`} fill="#0c0503" opacity={0.5} transform="translate(26 50)" />
        {/* dinding dalam */}
        <path d={`M${CX - 390} ${TY - 6}C${CX - 300} ${TY - 60} ${CX + 300} ${TY - 60} ${CX + 390} ${TY - 6}C${CX + 330} ${TY + 200} ${CX - 330} ${TY + 200} ${CX - 390} ${TY - 6}Z`} fill="url(#in)" />
        {BACK.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} opacity={s.o} fill="none" strokeLinecap="round" transform={`translate(0 -50)`} />)}
        {/* dua telur putih */}
        {[[CX - 74, TY + 50, -20, 0], [CX + 66, TY + 56, 16, 0.4]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, p) * 3})`}><ellipse cx={8} cy={14} rx={88} ry={60} fill="#2a1608" opacity={0.5} /><ellipse rx={86} ry={58} fill="url(#eg)" /><ellipse cx={-28} cy={-22} rx={24} ry={10} fill="#fff" opacity={0.85} transform="rotate(-14 -28 -22)" /></g>)}
        {/* mangkuk hadapan */}
        <path d={`M${CX - 404} ${TY}C${CX - 330} ${TY + 66} ${CX - 180} ${TY + 88} ${CX} ${TY + 90}C${CX + 180} ${TY + 88} ${CX + 330} ${TY + 66} ${CX + 404} ${TY}C${CX + 380} ${TY + 260} ${CX + 220} ${TY + 420} ${CX} ${TY + 424}C${CX - 220} ${TY + 420} ${CX - 380} ${TY + 260} ${CX - 404} ${TY}Z`} fill="url(#cu)" />
        {FOOT.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} opacity={s.o} fill="none" strokeLinecap="round" />)}
        {FRONT.map((s, i) => {
          if (!s.live) return <g key={i}><path d={s.d} stroke="#8a6638" strokeWidth={s.w} opacity={s.o * 0.4} fill="none" strokeLinecap="round" transform="translate(2 5)" /><path d={s.d} stroke={s.c} strokeWidth={s.w} opacity={s.o} fill="none" strokeLinecap="round" /></g>;
          // hidup: ditarik merentas (0–0.3), tinggal, kemudian larut (0.8–1)
          const p = (t * s.k + s.ph) % 1, g = Math.min(1, p / 0.3), e = g * g * (3 - 2 * g), o = p > 0.8 ? 1 - (p - 0.8) / 0.2 : Math.min(1, p * 25), hot = p < 0.4 ? 1 - Math.max(0, (p - 0.3) / 0.1) : 0;
          return <g key={i} opacity={o}><path d={s.d} pathLength={1} strokeDasharray={`${e} 2`} stroke="#8a6638" strokeWidth={s.w} opacity={0.35} fill="none" transform="translate(2 5)" /><path d={s.d} pathLength={1} strokeDasharray={`${e} 2`} stroke={s.c} strokeWidth={s.w} fill="none" strokeLinecap="round" opacity={0.95} />{hot > 0 && <><path d={s.d} pathLength={1} strokeDasharray={`0.07 2`} strokeDashoffset={-Math.max(0, e - 0.07)} stroke="#ffd27a" strokeWidth={s.w + 11} fill="none" strokeLinecap="round" opacity={0.35 * hot} /><path d={s.d} pathLength={1} strokeDasharray={`0.05 2`} strokeDashoffset={-Math.max(0, e - 0.05)} stroke="#fffdf0" strokeWidth={s.w + 3} fill="none" strokeLinecap="round" opacity={hot} /></>}</g>;
        })}
        {/* bulu halus terselit */}
        {[[CX - 250, TY + 190, -30], [CX + 230, TY + 230, 40], [CX + 40, TY + 340, 8]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.3) * 7})`} opacity={0.85}><path d="M0 0C26 -16 70 -18 100 0C70 14 26 14 0 0Z" fill="#6b5442" /><path d="M0 0H104" stroke="#d9c6a8" strokeWidth={2.4} />{[20, 36, 52, 68, 82].map((q) => <path key={q} d={`M${q} 0l12 -9M${q} 0l12 8`} stroke="#3a2a1e" strokeWidth={2} />)}</g>)}
        {Array.from({length: 40}, (_, i) => { const p = (t * (1 + (i % 2)) + i / 40) % 1, x = (i * 419) % 1920; return <circle key={i} cx={x + Math.sin(TAU * (p + i * 0.1)) * 30} cy={1000 - p * 860} r={1.6 + (i % 4)} fill="#ffe3ae" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
