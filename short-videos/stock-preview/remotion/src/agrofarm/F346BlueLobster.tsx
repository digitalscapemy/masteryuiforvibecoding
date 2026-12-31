import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache seni rakyat, pandangan atas: lobster biru berjalan di dasar pasir jingga. Pasir bergerak tepat satu tinggi skrin setiap loop. */
const INK = '#12284f', B1 = '#2459a6', B2 = '#3f86d0', B3 = '#8cc6ec', CR = '#fff1d6', OR = '#f2793a';
type P = [number, number];
const len = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const deg = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
/** Ruas kaki/lengan bersambung: kapsul tirus dari a ke b. */
const Seg: React.FC<{a: P; b: P; w0: number; w1: number; f: string; s: string; hi?: string}> = ({a, b, w0, w1, f, s, hi}) => {
  const L = len(a, b);
  return <g transform={`translate(${a[0]} ${a[1]}) rotate(${deg(a, b)})`}><path d={`M0 ${-w0}Q${L * 0.5} ${-(w0 + w1) * 0.62} ${L} ${-w1}A${w1} ${w1} 0 0 1 ${L} ${w1}Q${L * 0.5} ${(w0 + w1) * 0.5} 0 ${w0}A${w0} ${w0} 0 0 1 0 ${-w0}Z`} fill={f} stroke={s} strokeWidth={5} strokeLinejoin="round" />{hi && <path d={`M${L * 0.14} ${-w0 * 0.35}L${L * 0.84} ${-w1 * 0.35}`} stroke={hi} strokeWidth={Math.max(3, w1 * 0.4)} strokeLinecap="round" />}</g>;
};

const Lobster: React.FC<{t: number; sh?: boolean}> = ({t, sh}) => {
  const c = (x: string) => (sh ? '#8c3b17' : x), ink = c(INK);
  // perut: 6 ruas beralun dari badan ke ekor
  const segs: {x: number; y: number; a: number; w: number}[] = []; let x = 0, y = 96, a = 0;
  for (let i = 0; i < 6; i++) { a += 3.4 * wave(t, 2, -i * 0.09) + 0.6; segs.push({x, y, a, w: 104 - i * 9}); x -= Math.sin((a * Math.PI) / 180) * 47; y += Math.cos((a * Math.PI) / 180) * 47; }
  const fan = 0.5 + 0.5 * wave(t, 2, 0.1);
  return (
    <g>
      {/* sesungut panjang menyapu */}
      {[-1, 1].map((s) => { const q = wave(t, 2, s * 0.13), r = wave(t, 2, s * 0.13 - 0.12); return <path key={s} d={`M${s * 26} -238C${s * (70 + q * 14)} -400 ${s * (250 + q * 40)} -470 ${s * (330 + q * 46)} -330S${s * (400 + r * 60)} ${-20 + r * 40} ${s * (350 + r * 80)} ${150 + r * 30}`} fill="none" stroke={c(OR)} strokeWidth={9} strokeLinecap="round" />; })}
      {[-1, 1].map((s) => [0, 1].map((k) => <path key={`${s}${k}`} d={`M${s * 10} -262Q${s * (16 + k * 22)} -320 ${s * (26 + k * 34) + wave(t, 5, k * 0.3 + s * 0.1) * 10} -366`} fill="none" stroke={c(OR)} strokeWidth={6} strokeLinecap="round" />))}
      {/* kaki jalan: 4 pasang, tapak undur selaju pasir, kemudian diangkat ke depan */}
      {[-1, 1].map((s) => [0, 1, 2, 3].map((i) => {
        const ph = i * 0.25 + (s > 0 ? 0.5 : 0), st = wave(t, 6, ph), up = Math.max(0, Math.cos(TAU * (6 * t + ph)));
        const hip: P = [s * 74, -96 + i * 50], ft: P = [s * (262 - Math.abs(i - 1.4) * 16 - up * 22), -176 + i * 112 - st * 34], kn: P = [s * (176 + up * 8), (hip[1] + ft[1]) / 2 - 46 - up * 16 + i * 10];
        return <g key={`${s}${i}`}><Seg a={kn} b={ft} w0={10} w1={4} f={c(OR)} s={ink} /><Seg a={hip} b={kn} w0={15} w1={11} f={c(B2)} s={ink} hi={c(B3)} /></g>;
      }))}
      {/* ekor kipas */}
      <g transform={`translate(${x} ${y}) rotate(${a})`}>{[-2, 2, -1, 1, 0].map((k) => <g key={k} transform={`rotate(${-k * (19 + fan * 13)})`}><path d="M-13 -8C-46 50 -44 122 0 142C44 122 46 50 13 -8Z" fill={c(k ? (Math.abs(k) === 2 ? B1 : B2) : B1)} stroke={ink} strokeWidth={6} />{!sh && <><path d="M0 16V112M-15 48L-20 104M15 48L20 104" stroke={B3} strokeWidth={5} strokeLinecap="round" /><path d="M-26 124Q0 148 26 124" stroke={OR} strokeWidth={8} fill="none" strokeLinecap="round" /></>}</g>)}</g>
      {/* ruas perut, dari ekor ke badan supaya bertindih betul */}
      {segs.map((g, i) => ({g, i})).reverse().map(({g, i}) => <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.a})`}><path d={`M${-g.w * 0.86} -22Q0 -48 ${g.w * 0.86} -22L${g.w} 26Q${g.w * 0.96} 46 ${g.w * 0.78} 36Q0 66 ${-g.w * 0.78} 36Q${-g.w * 0.96} 46 ${-g.w} 26Z`} fill={c(i % 2 ? B1 : B2)} stroke={ink} strokeWidth={6} strokeLinejoin="round" />{!sh && <><path d={`M${-g.w * 0.66} 20Q0 46 ${g.w * 0.66} 20`} fill="none" stroke={B3} strokeWidth={6} strokeLinecap="round" /><circle cy={10} r={9} fill={OR} /><circle cx={-g.w * 0.42} cy={4} r={6} fill={CR} /><circle cx={g.w * 0.42} cy={4} r={6} fill={CR} /></>}</g>)}
      {/* lengan + sepit */}
      {[-1, 1].map((s) => {
        const sw = wave(t, 2, s > 0 ? 0 : 0.5), op = 0.5 - 0.5 * Math.cos(TAU * (3 * t + (s > 0 ? 0 : 0.5))), big = s > 0 ? 1.12 : 0.98;
        const p0: P = [s * 58, -168], p1: P = [s * (168 + sw * 8), -206 - sw * 10], p2: P = [s * (196 + sw * 14), -306 - sw * 22];
        return <g key={s}><Seg a={p0} b={p1} w0={20} w1={22} f={c(B1)} s={ink} hi={c(B3)} /><Seg a={p1} b={p2} w0={23} w1={21} f={c(B2)} s={ink} hi={c(B3)} />
          <g transform={`translate(${p2[0]} ${p2[1]}) scale(${s * big} ${big}) rotate(${-10 + sw * 5})`}>
            <g transform={`translate(-26 -86) rotate(${-4 - op * 30})`}><path d="M-22 14C-50 -34 -36 -120 22 -160C14 -112 26 -60 24 6Q0 26 -22 14Z" fill={c(B2)} stroke={ink} strokeWidth={6} strokeLinejoin="round" />{!sh && <path d="M-16 -16C-24 -58 -14 -96 6 -122" fill="none" stroke={B3} strokeWidth={7} strokeLinecap="round" />}</g>
            <path d="M-20 12C-62 -22 -62 -76 -34 -100Q-6 -112 4 -84C14 -124 24 -170 34 -214C78 -158 98 -78 66 -24Q42 18 14 20Q-8 22 -20 12Z" fill={c(B1)} stroke={ink} strokeWidth={6} strokeLinejoin="round" />
            {!sh && <><path d="M44 -168C70 -118 74 -66 50 -28" fill="none" stroke={B3} strokeWidth={8} strokeLinecap="round" />{[[8, -112], [14, -134], [21, -157]].map(([u, v], i) => <circle key={i} cx={u} cy={v} r={6} fill={CR} />)}<circle cx={4} cy={-42} r={15} fill={OR} /><circle cx={4} cy={-42} r={6} fill={CR} />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={4 + 26 * Math.cos((k * TAU) / 6)} cy={-42 + 26 * Math.sin((k * TAU) / 6)} r={4.5} fill={B3} />)}</>}
          </g></g>;
      })}
      {/* mata bertangkai */}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 34} -222) rotate(${s * 24 + wave(t, 3, s * 0.1) * 7})`}><path d="M0 8V-26" stroke={ink} strokeWidth={15} strokeLinecap="round" /><circle cy={-32} r={15} fill={ink} />{!sh && <circle cx={-4} cy={-37} r={5} fill={CR} />}</g>)}
      {/* karapas */}
      <path d="M0 -286C12 -252 34 -238 56 -206C92 -150 108 -60 98 34Q92 92 0 104Q-92 92 -98 34C-108 -60 -92 -150 -56 -206C-34 -238 -12 -252 0 -286Z" fill={c(B1)} stroke={ink} strokeWidth={7} strokeLinejoin="round" />
      {!sh && <g fill="none" strokeLinecap="round"><path d="M-74 -52Q0 6 74 -52" stroke={INK} strokeWidth={6} /><path d="M0 -14V82" stroke={INK} strokeWidth={5} /><path d="M-78 28C-86 -44 -74 -122 -46 -176" stroke={B3} strokeWidth={10} /><path d="M78 28C84 -30 76 -96 60 -138" stroke={B2} strokeWidth={9} />
        {[-1, 1].map((s) => <g key={s}><path d={`M${s * 14} 72C${s * 58} 62 ${s * 66} 20 ${s * 40} 4C${s * 20} 6 ${s * 20} 34 ${s * 38} 34`} stroke={CR} strokeWidth={6} />{[0, 1, 2].map((k) => <ellipse key={k} cx={s * (24 + k * 9)} cy={-92 - k * 30} rx={7} ry={13} transform={`rotate(${s * 28} ${s * (24 + k * 9)} ${-92 - k * 30})`} fill={B3} />)}</g>)}
        <path d="M0 -76C-22 -104 -22 -132 0 -160C22 -132 22 -104 0 -76Z" fill={OR} /><circle cy={-118} r={8} fill={CR} /><path d="M0 -190V-240" stroke={B3} strokeWidth={6} /></g>}
    </g>
  );
};

const R = mulberry32(3460);
const RIP = Array.from({length: 18}, (_, i) => ({y: i * 60 + R() * 10, p: R(), a: 9 + R() * 8, o: 0.35 + R() * 0.35}));
const DOTS = Array.from({length: 210}, () => ({x: R() * W, y: R() * H, r: 1.5 + R() * 3.5, c: R() < 0.5}));
const THINGS: {k: number; x: number; y: number; s: number; a: number}[] = [[0, 1800, 150, 1.05, 20], [1, 840, 90, 0.9, -20], [2, 1790, 560, 1, 0], [3, 850, 610, 0.95, 30], [1, 1850, 850, 0.85, 40], [2, 800, 890, 0.8, 0], [4, 640, 330, 0.8, 0], [4, 1700, 960, 1, 60], [4, 1010, 780, 0.7, 100], [3, 130, 1000, 0.7, -10], [4, 330, 90, 0.7, 40]].map(([k, x, y, s, a]) => ({k, x, y, s, a}));

const Thing: React.FC<{k: number; t: number; i: number}> = ({k, t, i}) => {
  if (k === 0) return <g>{[0, 1, 2, 3, 4].map((j) => <path key={j} transform={`rotate(${j * 72})`} d="M-24 -14Q-12 -88 0 -92Q12 -88 24 -14Z" fill="#c9402f" stroke="#7c2016" strokeWidth={5} strokeLinejoin="round" />)}<circle r={26} fill="#c9402f" />{[0, 1, 2, 3, 4].map((j) => <g key={j} transform={`rotate(${j * 72})`}>{[18, 38, 58].map((r) => <circle key={r} cy={-r} r={6.5 - r * 0.05} fill={CR} />)}</g>)}</g>;
  if (k === 1) return <g><path d="M0 46C-66 30 -78 -34 -46 -56Q-23 -70 0 -62Q23 -70 46 -56C78 -34 66 30 0 46Z" fill={CR} stroke="#a3552c" strokeWidth={5} />{[-2, -1, 0, 1, 2].map((j) => <path key={j} d={`M0 40Q${j * 16} -4 ${j * 21} -52`} stroke="#d98652" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
  if (k === 2) return <g>{[-3, -2, -1, 0, 1, 2, 3].map((j) => { const b = j * 26 + wave(t, 2, i * 0.2 + j * 0.05) * 16; return <path key={j} d={`M${j * 5} 60Q${j * 12} 0 ${b} ${-86 + Math.abs(j) * 14}Q${j * 12 + 16} 6 ${j * 5 + 9} 60Z`} fill={j % 2 ? '#1f7a6b' : '#2f9c83'} stroke="#0f4a45" strokeWidth={4} strokeLinejoin="round" />; })}<ellipse cy={62} rx={42} ry={14} fill="#d2622c" /></g>;
  if (k === 3) return <g><path d="M-58 24C-40 -8 -10 -50 62 -40C58 6 14 44 -30 42Q-58 40 -58 24Z" fill="#f7c9a0" stroke="#a3552c" strokeWidth={5} strokeLinejoin="round" />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${-30 + j * 22} ${-2 - j * 11}Q${-12 + j * 21} ${20 - j * 8} ${-14 + j * 20} ${40 - j * 9}`} stroke="#c9402f" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>;
  return <g><ellipse rx={36} ry={25} fill="#b9552a" stroke="#8c3b17" strokeWidth={4} /><path d="M-18 -8Q-4 -17 12 -12" stroke="#f0a878" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={50} cy={16} rx={17} ry={12} fill="#d88a5a" stroke="#8c3b17" strokeWidth={4} /></g>;
};

export const F346BlueLobster: React.FC = () => {
  const t = useT(), dy = t * H, sx = 1320 + wave(t, 1) * 16, rot = 5 + wave(t, 2, 0.2) * 2.4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f4a468'}}>
      <defs><radialGradient id="lg" cx="0.3" cy="0.25" r="0.95"><stop offset="0" stopColor="#ffd9a3" /><stop offset="0.5" stopColor="#f6ab6e" /><stop offset="1" stopColor="#e17a43" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#lg)" />
      {[0, -H].map((o) => <g key={o} transform={`translate(0 ${o + dy})`}>
        {RIP.map((r, i) => <path key={i} d={`M-20 ${r.y}` + Array.from({length: 13}, (_, j) => `Q${j * 160 + 60} ${r.y + (j % 2 ? 1 : -1) * r.a * 2 * Math.cos(j + r.p * TAU)} ${j * 160 + 140} ${r.y}`).join('')} fill="none" stroke="#fff0cf" strokeWidth={5} strokeLinecap="round" strokeDasharray={`${120 + r.p * 220} ${60 + r.p * 90}`} opacity={r.o * 0.7} />)}
        {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c ? '#c9602f' : '#fff0cf'} opacity={0.6} />)}
      </g>)}
      {[-H, 0, H].map((o) => <g key={o} transform={`translate(0 ${o + dy})`}>{THINGS.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y})`}><ellipse cx={14} cy={22} rx={70 * h.s} ry={52 * h.s} fill="#b34f22" opacity={0.28} /><g transform={`rotate(${h.a}) scale(${h.s})`}><Thing k={h.k} t={t} i={i} /></g></g>)}</g>)}
      <g transform={`translate(${sx + 28} ${611}) rotate(${rot}) scale(0.88)`} opacity={0.42}><Lobster t={t} sh /></g>
      <g transform={`translate(${sx} ${578}) rotate(${rot}) scale(0.88)`}><Lobster t={t} /></g>
      {/* buih naik ke arah kamera */}
      {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1, q = Math.sin(Math.PI * u); return <g key={i} opacity={q * 0.85}><circle cx={sx + 40 + ((i * 53) % 90) + u * 60} cy={320 - u * 200} r={(5 + (i % 3) * 4) * (0.5 + u)} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={3} /></g>; })}
    </svg>
  );
};
