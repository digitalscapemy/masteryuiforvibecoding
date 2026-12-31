import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {BROWN, Cow, CREAM, HOLSTEIN} from './cow';

/** Padang ragut waktu matahari terbit: lembu tenusu besar di kanan, kawanan + kandang di belakang, ruang kosong langit kiri. */
const SUN = {x: 610, y: 560};

type Blade = {x: number; y: number; h: number; w: number; lean: number; ph: number; c: string};
const blades = (seed: number, n: number, y0: number, y1: number, h0: number, h1: number, cols: string[]): Blade[] => {
  const r = mulberry32(seed);
  return Array.from({length: n}, (_, i) => ({
    x: ((i + r()) / n) * (W + 120) - 60, y: y0 + r() * (y1 - y0), h: h0 + r() * (h1 - h0), w: 3 + r() * 5, lean: (r() - 0.5) * 36, ph: r() * 0.12, c: cols[Math.floor(r() * cols.length)],
  })).sort((a, b) => a.y - b.y);
};
const BACK = blades(11, 260, 868, 930, 26, 56, ['#5f8f35', '#7ba643', '#4c7a2e', '#97b750', '#b9c65c']);
const MID = blades(23, 230, 965, 1030, 50, 112, ['#3f7029', '#558734', '#6d9d3d', '#33601f', '#8bb048']);
const FRONT = blades(37, 130, 1085, 1130, 110, 235, ['#1d3d19', '#25491c', '#173214', '#2f5721']);

const Grass: React.FC<{b: Blade[]; t: number; amp: number}> = ({b, t, amp}) => (
  <g>
    {b.map((g, i) => {
      const s = (wave(t, 2, -g.x / 1500 + g.ph) + 0.4 * wave(t, 5, -g.x / 700 + g.ph)) * amp * (g.h / 100) + g.lean * (g.h / 100);
      const tx = g.x + s, ty = g.y - g.h;
      return <path key={i} fill={g.c} d={`M${g.x - g.w} ${g.y}Q${g.x - g.w * 0.6 + s * 0.25} ${g.y - g.h * 0.55} ${tx} ${ty}Q${g.x + g.w * 0.7 + s * 0.3} ${g.y - g.h * 0.5} ${g.x + g.w} ${g.y}Z`} />;
    })}
  </g>
);

const FLOWERS = (() => {
  const r = mulberry32(71);
  return Array.from({length: 26}, () => ({x: r() * W, y: 985 + r() * 60, h: 48 + r() * 60, s: 0.7 + r() * 0.6, ph: r(), k: r() > 0.45}));
})();

const Palm: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string; c2: string; bend: number}> = ({x, y, s, t, ph, c, c2, bend}) => {
  const sw = wave(t, 1, ph) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-7 0C-4 -70 ${bend * 0.4} -140 ${bend - 4 + sw} -214L${bend + 5 + sw} -214C${bend * 0.5 + 9} -140 6 -70 8 0Z`} fill={c} />
      <g transform={`translate(${bend + sw} -214)`}>
        {[-172, -148, -118, -88, -60, -32, -8, 14, 194].map((a, i) => {
          const an = a + wave(t, 2, ph + i * 0.09) * 3.2;
          return (
            <g key={i} transform={`rotate(${an})`}>
              <path d="M0 0C34 -20 76 -18 112 14C78 2 36 4 0 8Z" fill={i % 2 ? c : c2} />
              <path d="M14 0l4 20M30 -4l5 23M46 -5l6 23M62 -3l6 21M78 2l5 17M94 8l4 12" stroke={i % 2 ? c : c2} strokeWidth={5} strokeLinecap="round" />
            </g>
          );
        })}
        <circle cx={-6} cy={8} r={7} fill={c} /><circle cx={7} cy={9} r={7} fill={c} />
      </g>
    </g>
  );
};

const Tree: React.FC<{x: number; y: number; s: number; t: number; ph: number; a: string; b: string; l: string}> = ({x, y, s, t, ph, a, b, l}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6 0C-4 -30 -8 -50 -26 -70L-18 -74C-8 -62 0 -54 2 -44C6 -58 16 -66 28 -76L34 -70C18 -54 10 -34 10 0Z" fill={a} />
    <g transform={`translate(${wave(t, 1, ph) * 1.6} 0)`}>
      <path d="M-92 -72C-104 -96 -74 -116 -54 -112C-44 -138 -4 -146 14 -128C38 -142 74 -128 74 -106C100 -104 106 -78 88 -68C50 -58 -50 -58 -92 -72Z" fill={a} />
      <path d="M-84 -84C-80 -106 -60 -110 -48 -106C-36 -130 -6 -136 12 -120C34 -132 64 -122 64 -104C40 -96 -40 -84 -84 -84Z" fill={b} />
      <path d="M-72 -96C-64 -108 -54 -106 -46 -103C-34 -126 -8 -131 8 -118C-10 -112 -40 -100 -72 -96Z" fill={l} />
    </g>
  </g>
);

const Egret: React.FC<{x: number; y: number; s: number; t: number; ph: number; flip?: boolean}> = ({x, y, s, t, ph, flip}) => {
  const n = wave(t, 2, ph) * 5 + wave(t, 4, ph) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-4 -34L-8 0M8 -34L10 0" stroke="#4a4034" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M-24 -62C-10 -84 26 -80 48 -42C28 -32 -10 -28 -22 -44Z" fill="#fff8ea" />
      <path d="M-2 -56C16 -66 34 -56 48 -42C30 -38 8 -40 -2 -56Z" fill="#dccdbd" />
      <g transform={`translate(${n} ${Math.abs(n) * 0.3})`}>
        <path d="M-22 -50C-40 -66 -18 -86 -28 -106C-32 -118 -46 -118 -50 -108C-46 -102 -40 -100 -38 -92C-36 -78 -48 -62 -28 -44Z" fill="#fff8ea" />
        <path d="M-48 -112L-76 -103L-48 -103Z" fill="#f0a63a" /><circle cx={-42} cy={-109} r={2.3} fill="#2a1c14" />
        <path d="M-40 -117C-30 -119 -24 -112 -22 -102" stroke="#f0c48a" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

const Cloud: React.FC<{x: number; y: number; s: number; t: number; ph: number; o: number}> = ({x, y, s, t, ph, o}) => (
  <g transform={`translate(${x + wave(t, 1, ph) * 16} ${y + wave(t, 1, ph + 0.25) * 3}) scale(${s})`} opacity={o}>
    <path d="M-190 20C-200 0 -160 -14 -134 -8C-120 -38 -66 -44 -44 -22C-20 -52 44 -50 60 -18C88 -34 130 -22 132 0C164 -4 196 8 186 20C120 30 -120 30 -190 20Z" fill="url(#cl)" />
    <path d="M-134 -8C-120 -38 -66 -44 -44 -22C-20 -52 44 -50 60 -18C88 -34 130 -22 132 0" stroke="#fff6e0" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

const Barn: React.FC = () => (
  <g transform="translate(250 690)">
    {/* silo */}
    <g><rect x={214} y={-150} width={52} height={150} fill="url(#silo)" /><path d="M212 -150C214 -178 266 -178 268 -150Z" fill="#b9a7a0" /><path d="M214 -120h52M214 -90h52M214 -60h52M214 -30h52" stroke="#7b6a6c" strokeWidth={2} opacity={0.6} />
      <rect x={274} y={-116} width={42} height={116} fill="url(#silo)" /><path d="M272 -116C274 -140 316 -140 318 -116Z" fill="#a8968f" /><path d="M274 -88h42M274 -58h42M274 -28h42" stroke="#7b6a6c" strokeWidth={2} opacity={0.6} /></g>
    {/* kandang terbuka */}
    <rect x={-150} y={-66} width={350} height={66} fill="#3b2a2a" />
    <rect x={-150} y={-66} width={350} height={22} fill="#241819" opacity={0.6} />
    {[-150, -92, -34, 24, 82, 140, 192].map((p) => <rect key={p} x={p} y={-70} width={8} height={70} fill="#8a5b3c" />)}
    <path d="M-150 -24H200M-150 -12H200" stroke="#c39a6b" strokeWidth={3.5} />
    <path d="M-176 -62L-118 -122H168L226 -62Z" fill="url(#roof)" />
    <path d="M-60 -122L-44 -142H94L110 -122Z" fill="#8f3f2c" /><rect x={-40} y={-124} width={130} height={5} fill="#3b1d18" />
    <path d={Array.from({length: 24}, (_, i) => `M${-114 + i * 12} -121L${-168 + i * 16.6} -64`).join('')} stroke="#5e2519" strokeWidth={1.6} opacity={0.5} />
    <path d="M-118 -122H168" stroke="#ffcf94" strokeWidth={3} /><path d="M-176 -62H226" stroke="#4a1d15" strokeWidth={4} />
  </g>
);

const Fence: React.FC<{y: number; s: number; from: number; to: number}> = ({y, s, from, to}) => {
  const posts: number[] = [];
  for (let x = from; x <= to; x += 128 * s) posts.push(x);
  const yy = (x: number) => y + Math.sin(x / 300) * 6;
  const rail = (dy: number) => 'M' + posts.map((p) => `${p} ${yy(p) + dy}`).join('L');
  return (
    <g>
      {[-52, -30].map((d) => <g key={d}><path d={rail(d * s)} stroke="#5f412c" strokeWidth={9 * s} fill="none" /><path d={rail((d - 2.6) * s)} stroke="#e9b67c" strokeWidth={2.6 * s} fill="none" /></g>)}
      {posts.map((p, i) => <g key={i} transform={`translate(${p} ${yy(p)}) scale(${s})`}><path d="M-7 4L-6 -68L0 -74L7 -68L8 4Z" fill="#6b4a33" /><path d="M-7 4L-6 -68L0 -74L-1 4Z" fill="#d79f68" opacity={0.75} /></g>)}
    </g>
  );
};

export const F001CattlePasture: React.FC = () => {
  const t = useT();
  const glow = 1 + 0.03 * wave(t, 1);
  const r = mulberry32(5);
  const motes = Array.from({length: 34}, () => {
    const x = 80 + r() * 1050, y = 640 + r() * 260, k = 1 + Math.floor(r() * 2), p = r();
    return {x: x + wave(t, k, p) * 22, y: y + wave(t, 1, p * 3) * 14, o: 0.25 + 0.3 * wave(t, 2, p * 7), s: 1 + r() * 1.6};
  });
  return (
    <AbsoluteFill style={{background: '#f6c58f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fa9c4" /><stop offset="0.35" stopColor="#a9cbc9" /><stop offset="0.68" stopColor="#f7dcae" /><stop offset="1" stopColor="#ffc27d" /></linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.09" stopColor="#fff3c4" /><stop offset="0.14" stopColor="#ffe3a0" stopOpacity="0.75" /><stop offset="0.45" stopColor="#ffcf83" stopOpacity="0.3" /><stop offset="1" stopColor="#ffc478" stopOpacity="0" /></radialGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.34" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></linearGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f3c9a4" stopOpacity="0.35" /></linearGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9b6b4" /><stop offset="1" stopColor="#efcda2" /></linearGradient>
          <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f9d8c" /><stop offset="1" stopColor="#d9c592" /></linearGradient>
          <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f8a5b" /><stop offset="1" stopColor="#b6b565" /></linearGradient>
          <linearGradient id="f1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c6c566" /><stop offset="0.4" stopColor="#94ae4b" /><stop offset="1" stopColor="#5d8a35" /></linearGradient>
          <linearGradient id="f2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fae49" /><stop offset="0.35" stopColor="#5f8f36" /><stop offset="1" stopColor="#234a1c" /></linearGradient>
          <radialGradient id="lit" gradientUnits="userSpaceOnUse" cx={SUN.x} cy="690" r="720" gradientTransform="translate(0 480) scale(1 0.3)"><stop offset="0" stopColor="#ffeaa8" stopOpacity="0.75" /><stop offset="1" stopColor="#ffeaa8" stopOpacity="0" /></radialGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9c4" stopOpacity="0" /><stop offset="0.5" stopColor="#ffe9c4" stopOpacity="0.62" /><stop offset="1" stopColor="#ffe9c4" stopOpacity="0" /></linearGradient>
          <linearGradient id="silo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a08f8c" /><stop offset="0.7" stopColor="#e8d5c1" /><stop offset="1" stopColor="#ffe6c0" /></linearGradient>
          <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9714a" /><stop offset="1" stopColor="#9a402a" /></linearGradient>
          <radialGradient id="shadow"><stop offset="0" stopColor="#0f2410" stopOpacity="0.72" /><stop offset="0.6" stopColor="#0f2410" stopOpacity="0.36" /><stop offset="1" stopColor="#0f2410" stopOpacity="0" /></radialGradient>
          <radialGradient id="vig" cx="0.45" cy="0.45" r="0.8"><stop offset="0.62" stopColor="#1c2210" stopOpacity="0" /><stop offset="1" stopColor="#1c2210" stopOpacity="0.42" /></radialGradient>
        </defs>

        <rect width={W} height={720} fill="url(#sky)" />
        <circle cx={SUN.x} cy={SUN.y} r={560 * glow} fill="url(#sun)" />
        <g transform={`translate(${SUN.x} ${SUN.y})`}>
          {[-168, -146, -121, -97, -74, -49, -27, -9].map((a, i) => (
            <path key={a} transform={`rotate(${a + wave(t, 1, i * 0.17) * 1.6})`} d={`M40 -4L900 ${-34 - (i % 3) * 14}L900 ${34 + (i % 2) * 18}L40 4Z`} fill="url(#ray)" opacity={0.42 + 0.22 * wave(t, 1 + (i % 2), i * 0.21)} />
          ))}
        </g>
        <Cloud x={1290} y={150} s={1.25} t={t} ph={0.1} o={0.7} /><Cloud x={1690} y={262} s={0.95} t={t} ph={0.5} o={0.6} />
        <Cloud x={150} y={420} s={0.8} t={t} ph={0.3} o={0.5} /><Cloud x={980} y={430} s={0.65} t={t} ph={0.8} o={0.5} />

        {/* bukit */}
        <path d="M0 560C120 500 220 470 330 520C430 560 520 590 640 560C780 520 900 440 1040 470C1180 500 1260 560 1400 530C1560 490 1700 430 1920 490V760H0Z" fill="url(#h1)" />
        <path d="M0 610C160 560 260 590 400 615C560 640 700 600 860 580C1040 560 1180 610 1340 600C1520 590 1700 530 1920 570V780H0Z" fill="url(#h2)" />
        <rect x={0} y={560} width={W} height={110} fill="url(#mist)" opacity={0.7 + 0.12 * wave(t, 1)} />
        <path d="M0 660C200 625 420 650 640 660C900 672 1200 630 1500 640C1680 646 1800 630 1920 626V800H0Z" fill="url(#h3)" />
        <g>
          {Array.from({length: 25}, (_, i) => <Tree key={i} x={i * 82 - 10 + ((i * 37) % 29)} y={668 - ((i * 13) % 11)} s={0.32 + ((i * 7) % 5) * 0.05} t={t} ph={i * 0.13} a="#5d7f57" b="#7d9a5f" l="#bdbb77" />)}
        </g>
        <Palm x={62} y={700} s={0.95} t={t} ph={0.1} c="#4b6844" c2="#6f8a4e" bend={34} />
        <Palm x={20} y={706} s={0.7} t={t} ph={0.4} c="#567250" c2="#7d9457" bend={-26} />
        <Palm x={1846} y={706} s={1.15} t={t} ph={0.6} c="#48653f" c2="#69864a" bend={-40} />
        <Palm x={1890} y={712} s={0.85} t={t} ph={0.9} c="#4f6d45" c2="#738e4f" bend={26} />

        {/* padang tengah */}
        <path d="M0 694C260 676 520 690 800 694C1160 700 1500 676 1920 690V1080H0Z" fill="url(#f1)" />
        <Tree x={640} y={712} s={0.9} t={t} ph={0.2} a="#56763f" b="#7f9a4a" l="#d3c878" />
        <Barn />
        <rect width={W} height={400} y={680} fill="url(#lit)" />
        <rect x={0} y={650} width={W} height={90} fill="url(#mist)" opacity={0.55 + 0.12 * wave(t, 1, 0.4)} />

        {/* kawanan */}
        {([
          [1046, 662, 0.13, CREAM, 'stand', 0.7, 0.3, true], [668, 648, 0.12, BROWN, 'graze', 0.35, 0.3, true],
          [520, 694, 0.21, HOLSTEIN, 'graze', 0.55, 0.16, false], [770, 690, 0.235, BROWN, 'stand', 0.2, 0.1, true],
        ] as const).map(([x, y, s, c, pose, ph, far, hump], i) => (
          <g key={i} transform={`translate(${i % 2 ? x + 640 * s : x} ${y}) scale(${i % 2 ? -s : s} ${s})`}>
            <ellipse cx={360} cy={562} rx={370} ry={34} fill="url(#shadow)" />
            <Cow id={`c${i}`} coat={c} t={t} pose={pose} ph={ph} far={far} hump={hump} />
          </g>
        ))}
        <Fence y={862} s={0.92} from={-30} to={1960} />
        <Grass b={BACK} t={t} amp={9} />
        <Egret x={985} y={918} s={1.05} t={t} ph={0.15} />
        <Egret x={352} y={902} s={0.82} t={t} ph={0.6} flip />
        <path d="M0 892C300 872 700 884 1000 894C1300 902 1620 884 1920 890V1080H0Z" fill="url(#f2)" />
        <Grass b={BACK.map((g, i) => ({...g, x: g.x + 9, y: g.y + 26 + (i % 5) * 9, h: g.h * 1.1}))} t={t} amp={10} />

        {/* lembu utama */}
        
        <ellipse cx={1430} cy={1000} rx={440} ry={44} fill="url(#shadow)" />
        <g transform="translate(1066 388) scale(1.1)"><Cow id="hero" coat={HOLSTEIN} t={t} detail udder /></g>
        <Grass b={MID} t={t} amp={16} />
        {FLOWERS.map((f, i) => {
          const s = wave(t, 2, -f.x / 1500 + f.ph * 0.1) * 6;
          return (
            <g key={i}><path d={`M${f.x} ${f.y}Q${f.x} ${f.y - f.h * 0.5} ${f.x + s} ${f.y - f.h}`} stroke="#5d8a35" strokeWidth={2.6} fill="none" />
              <g transform={`translate(${f.x + s} ${f.y - f.h}) scale(${f.s}) rotate(${s})`}>
                {f.k ? <>{Array.from({length: 8}, (_, k) => <ellipse key={k} rx={3.6} ry={9} cy={-9} transform={`rotate(${k * 45})`} fill="#fff8ec" />)}<circle r={5.4} fill="#f5b330" /></>
                  : <>{Array.from({length: 5}, (_, k) => <ellipse key={k} rx={5} ry={6.6} cy={-6} transform={`rotate(${k * 72})`} fill="#ffc83d" />)}<circle r={3.6} fill="#d9821f" /></>}
              </g></g>
          );
        })}
        {motes.map((m, i) => <circle key={i} cx={m.x} cy={m.y} r={m.s} fill="#fff4c9" opacity={Math.max(0, m.o)} />)}
        <Grass b={FRONT} t={t} amp={20} />
        <rect width={W} height={H} fill="url(#vig)" />
      </svg>
    </AbsoluteFill>
  );
};
