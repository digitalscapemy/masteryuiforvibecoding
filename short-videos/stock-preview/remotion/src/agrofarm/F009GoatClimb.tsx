import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: kambing melompat dari teres batu ke teres batu; kamera ikut 2 lompatan setiap loop. */
const SX = 430, SY = 205, GX = 1130, GY = 600;
const sm = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (k * 6 - 15) + 10); };
/** Sapuan cat air: beberapa salinan lutsinar dengan tepi bergerigi + garis tepi gelap. */
const wash = (seed: number, pts: [number, number][], j: number, n = 4) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const q = pts.flatMap(([x, y], i) => { const [a, b] = pts[(i + 1) % pts.length]; return [0, 1, 2, 3].map((k) => [x + (a - x) * k / 4 + (r() - 0.5) * j, y + (b - y) * k / 4 + (r() - 0.5) * j]); }); return 'M' + q.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'; }); };
const Wash: React.FC<{d: string[]; c: string; o: number; e?: string}> = ({d, c, o, e}) => <g>{d.map((p, i) => <path key={i} d={p} fill={c} opacity={o} />)}<path d={d[0]} fill="none" stroke={e ?? c} strokeWidth={3} opacity={0.5} strokeLinejoin="round" /></g>;
const PEAK = [[40, '#b7cfe0', 440, 0.16], [77, '#8fb1cb', 560, 0.17], [91, '#7a9bb4', 690, 0.16]].map(([s, c, y, o], q) => { const r = mulberry32(s as number); const p: [number, number][] = [[-60, 1150]]; for (let i = 0; i <= 11; i++) p.push([-60 + i * 190, (y as number) - (i % 2 ? 150 : 0) - r() * (170 - q * 30)]); p.push([2050, 1150]); return {d: wash(s as number, p, 26), c: c as string, o: o as number}; });
const LEDGE = [5, 18].map((s) => { const r = mulberry32(s); const v = () => (r() - 0.5) * 40;
  return {top: wash(s, [[-150, 0], [-60, -12 + v() * 0.2], [120, -6], [300, 6], [322, 40], [180, 58], [-120, 46]], 12), face: wash(s + 1, [[-150, 10], [322, 24], [336 + v(), 180], [430, 300], [440, 900], [-190, 900], [-170 + v(), 420], [-196, 200]], 26, 4),
    cr: Array.from({length: 9}, () => { const x = -130 + r() * 420, y = 70 + r() * 230; return `M${x} ${y}l${v()} ${40 + r() * 50}l${v()} ${30 + r() * 60}`; }), dab: Array.from({length: 9}, (_, i) => { const x = -110 + (i % 3) * 135 + r() * 50, y = 130 + Math.floor(i / 3) * 120 + r() * 40, a = 50 + r() * 45, b = 26 + r() * 30; return wash(s * 9 + i, [0, 1, 2, 3, 4, 5].map((k): [number, number] => [x + a * Math.cos(k * 1.047), y + b * Math.sin(k * 1.047)]), 16, 3); }), side: wash(s + 77, [[232, 40], [322, 24], [380, 170], [440, 300], [450, 900], [330, 900], [300, 420], [262, 210]], 16, 3), lit: wash(s + 78, [[-150, 30], [-20, 40], [-60, 220], [-110, 420], [-186, 420], [-170, 200]], 18, 3), tuft: Array.from({length: 6}, () => -120 + r() * 400)}; });
const SPL = (() => { const r = mulberry32(61); return Array.from({length: 46}, () => ({x: r() * W, y: r() * 760, s: 2 + r() * 11, c: ['#8fb1cb', '#d9b48a', '#9cbf9a'][Math.floor(r() * 3)], o: 0.1 + r() * 0.2})); })();

const Goat: React.FC<{q: number; t: number}> = ({q, t}) => {
  const air = Math.sin(Math.PI * Math.min(1, Math.max(0, q))), a = q > 0 && q < 1 ? air : 0, tuck = a, sway = wave(t, 4) * 4;
  const leg = (x: number, y: number, hip: number, kn: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${hip})`}><path d="M-19 -10C-16 30 -10 50 -8 74L8 74C12 46 19 20 19 -12Z" fill={c} /><g transform={`translate(0 70) rotate(${kn})`}><path d="M-8 -6L-6 62H7L8 -6Z" fill={c} /><path d="M-8 60L-10 78H12L8 60Z" fill="#2a2a35" /></g></g>;
  return (
    <g transform={`rotate(${-20 * Math.cos(Math.PI * Math.min(1, Math.max(0, q))) * a - 4 * a})`}>
      {leg(-98, -140, 34 * tuck, 24 * tuck, '#5b5563', 0)}{leg(84, -146, -52 * tuck, 74 * tuck, '#5b5563', 1)}
      <path d="M-150 -196C-120 -240 -40 -226 30 -232C70 -240 110 -236 122 -196C132 -150 110 -120 66 -116C0 -100 -80 -104 -124 -118C-156 -130 -166 -166 -150 -196Z" fill="#8f7f7c" />
      <path d="M-150 -196C-120 -240 -40 -226 30 -232C70 -240 110 -236 122 -196C60 -206 -60 -196 -152 -168Z" fill="#c9b5a4" opacity={0.75} />
      <path d="M-110 -110C-60 -90 20 -90 66 -114C90 -120 60 -150 0 -146C-60 -144 -110 -136 -110 -110Z" fill="#544c5c" opacity={0.6} />
      
      {leg(-112, -138, 22 * tuck, 34 * tuck, '#8f7f7c', 2)}{leg(98, -146, -66 * tuck, 84 * tuck, '#9c8b85', 3)}
      <path d="M-146 -196C-170 -214 -176 -238 -166 -252C-154 -240 -142 -222 -134 -206Z" fill="#6b6068" transform={`rotate(${sway * 2} -146 -200)`} />
      <g transform={`rotate(${sway + 10 * a} 92 -214)`}>
        <path d="M66 -222C84 -270 104 -300 128 -322L172 -286C150 -250 140 -220 124 -180Z" fill="#9c8b85" /><path d="M66 -222C84 -270 104 -300 128 -322L144 -310C118 -280 100 -250 92 -212Z" fill="#cdbaa9" opacity={0.7} />
        <path d="M118 -322C126 -354 168 -352 184 -330L232 -286C236 -270 220 -264 206 -268C180 -272 150 -272 138 -284C122 -296 114 -306 118 -322Z" fill="#a89790" /><path d="M206 -268C200 -240 204 -226 194 -206C184 -226 184 -250 186 -270Z" fill="#e6d8c8" />
        <path d="M146 -346C136 -400 96 -432 48 -430C88 -412 112 -384 124 -338Z" fill="#4b4552" /><path d="M160 -348C160 -404 128 -446 82 -456C118 -430 136 -396 140 -346Z" fill="#6f6570" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${142 - i * 14} ${-368 - i * 18}l-12 8`} stroke="#d8cabb" strokeWidth={4} opacity={0.6} />)}
        <path d="M130 -326C104 -330 90 -316 80 -304C100 -298 120 -304 136 -314Z" fill="#7a6d70" transform={`rotate(${sway * 1.500} 130 -320)`} /><circle cx={170} cy={-318} r={6} fill="#1f1d26" />
      </g>
    </g>);
};

export const F009GoatClimb: React.FC = () => {
  const t = useT(), w = 2 * t, i0 = Math.floor(w), f = w - i0;
  const q = (f - 0.42) / 0.42, prog = i0 + sm(q), cam = w - 0.08 + 0.075 * Math.sin(TAU * (f - 0.13)); // kamera licin
  const gx = GX + (prog - cam) * SX, gy = GY - (prog - cam) * SY - (q > 0 && q < 1 ? 175 * Math.sin(Math.PI * q) : 0), squash = 1 - 0.06 * Math.exp(-(((f - 0.36) / 0.05) ** 2)) - 0.07 * Math.exp(-(((f - 0.88) / 0.04) ** 2));
  return (
    <AbsoluteFill style={{background: '#f7f3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f9a" cx="0.3" cy="0.2" r="0.8"><stop offset="0" stopColor="#ffe9c9" /><stop offset="0.5" stopColor="#eaf0ee" /><stop offset="1" stopColor="#c8dbe6" /></radialGradient>
          <linearGradient id="f9m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f3ea" stopOpacity="0" /><stop offset="0.5" stopColor="#f7f3ea" stopOpacity="0.5" /><stop offset="1" stopColor="#f7f3ea" stopOpacity="0" /></linearGradient>
          <pattern id="f9p" width={90} height={90} patternUnits="userSpaceOnUse">{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 53) % 90} cy={(i * 31 + i * i) % 90} r={0.8 + (i % 3) * 0.5} fill={i % 2 ? '#fff' : '#5a6470'} opacity={0.13} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#f9a)" />
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={s.o} />)}
        <g transform={`translate(560 250)`}>{[92, 86, 80].map((r) => <circle key={r} r={r} fill="#f2b98a" opacity={0.22} />)}</g>
        {PEAK.map((p, i) => <g key={i}><g transform={`translate(${8 * (i + 1) * wave(t, 1, i * 0.2)} 0)`}><Wash d={p.d} c={p.c} o={p.o} /></g><g transform={`translate(${-60 + 60 * wave(t, 1, i * 0.33)} ${560 + i * 100})`}><path d="M-100 60C300 -20 700 30 1000 20C1400 0 1800 60 2150 30V180C1700 230 1300 150 900 200C500 240 200 170 -100 200Z" fill="url(#f9m)" /></g></g>)}
        {/* burung */}
        {[0, 1, 2].map((i) => { const fl = 12 * wave(t, 8, i * 0.3); return <path key={i} d={`M-26 ${-fl}Q-10 ${-8 - fl * 0.3} 0 0Q10 ${-8 - fl * 0.3} 26 ${-fl}`} transform={`translate(${330 + i * 84 + 40 * wave(t, 1, 0.1)} ${440 - i * 34 + 16 * wave(t, 1, 0.35)})`} stroke="#5a6474" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
        {/* tebing */}
        {Array.from({length: 8}, (_, i) => 5 - i).map((n) => { const L = LEDGE[((n + i0) % 2 + 2) % 2], x = GX + (n + i0 - cam) * SX, y = GY - (n + i0 - cam) * SY; return (
          <g key={n} transform={`translate(${x} ${y})`}><path d="M-176 14L322 24L386 180L440 300V1200H-190Z" fill="#d3d5d4" /><Wash d={L.face} c="#6d7486" o={0.2} e="#3e4458" />{L.dab.map((d, k) => <Wash key={k} d={d} c={k % 3 === 1 ? '#8b7a78' : '#4d566e'} o={0.09} e="#3e4458" />)}<Wash d={L.side} c="#343c55" o={0.17} /><Wash d={L.lit} c="#f3e3cb" o={0.2} />{L.cr.map((c, k) => <path key={k} d={c} stroke="#343a4e" strokeWidth={4} fill="none" opacity={0.42} strokeLinecap="round" />)}
            <Wash d={L.top} c="#cfc3ac" o={0.42} e="#6b6256" />{L.tuft.map((x2, k) => { const s = 6 * wave(t, 2, k * 0.2); return <path key={k} d={`M${x2} 12q${-10 + s} -18 ${-16 + s} -30M${x2 + 5} 12q${s} -22 ${2 + s} -40M${x2 + 10} 12q${8 + s} -16 ${18 + s} -26`} stroke={k % 2 ? '#7f9d5b' : '#a7a85e'} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />; })}</g>); })}
        <ellipse cx={gx + 20} cy={GY - (Math.round(prog) - cam) * SY + 14} rx={150} ry={16} fill="#2e3348" opacity={q > 0.1 && q < 0.9 ? 0 : 0.32} />
        <g transform={`translate(${gx} ${gy + 14}) scale(1.06 ${1.06 * squash})`}><Goat q={q} t={t} /></g>
        {/* batu kecil jatuh */}
        {[0, 1, 2].map((k) => { const u = (f - 0.44) / 0.4; return u > 0 && u < 1 ? <circle key={k} cx={GX + (i0 - cam) * SX - 60 - k * 34 - 60 * u} cy={GY - (i0 - cam) * SY + 10 - 60 * u + 420 * u * u} r={(9 - k * 2) * Math.min(1, (1 - u) * 5, u * 8)} fill="#565d70" /> : null; })}
        <rect width={W} height={H} fill="url(#f9p)" />
      </svg>
    </AbsoluteFill>
  );
};
