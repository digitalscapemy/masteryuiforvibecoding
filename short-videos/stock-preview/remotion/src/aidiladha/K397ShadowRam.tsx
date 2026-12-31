import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, r = mulberry32(97);
const RAM = 'M-330 150C-350 60 -320 -20 -230 -44C-120 -74 20 -74 120 -60C150 -92 170 -130 176 -168C140 -176 108 -210 112 -254C118 -310 178 -338 228 -318C272 -300 286 -248 262 -214C300 -210 340 -186 372 -148C392 -124 384 -98 356 -92C326 -88 300 -92 276 -84C262 -40 244 10 226 56C216 90 214 120 216 150L210 330H164L150 170H100L84 330H40L30 168C-50 184 -120 180 -176 168L-190 330H-238L-246 190L-266 330H-312Z';
const HOLE = 'M214 -222C176 -226 158 -258 180 -282C204 -302 240 -286 240 -258C240 -240 222 -232 212 -242';
const stone = (w: number, h: number) => 'M' + Array.from({length: 14}, (_, i) => { const a = (i / 14) * TAU + 0.2, q = 0.88 + r() * 0.2, c = Math.cos(a), s = Math.sin(a); return `${(Math.sign(c) * Math.abs(c) ** 0.72 * w * q).toFixed(1)} ${(Math.sign(s) * Math.abs(s) ** 0.78 * h * q).toFixed(1)}`; }).join('L') + 'Z';
const ROCK: {x: number; y: number; w: number; h: number; d: string; c: number; a: number}[] = [[-150, -44, 120, 46], [70, -40, 104, 42], [-40, -120, 128, 38], [120, -112, 60, 34], [-120, -186, 66, 34], [22, -190, 74, 36], [100, -240, 46, 24], [-60, -252, 52, 32], [30, -262, 38, 28], [84, -296, 50, 22], [40, -326, 26, 18], [120, -330, 30, 16]].map(([x, y, w, h]) => ({x, y, w, h, d: stone(w, h), c: r(), a: (r() - 0.5) * 14}));
export const K397ShadowRam: React.FC = () => {
  const t = useT(), c = Math.cos(TAU * t), q = S((c + 0.55) / 1.1), lx = 330 - (1 - q) * 330, ly = 640 - (1 - q) * 330, sk = (1 - q) * 0.62, sx = 0.92 + (1 - q) * 0.42, sy = 0.92 - (1 - q) * 0.42, blurry = 1 - q, WX = 1210;
  // bila cahaya betul, bayang longgokan batu menjadi biri-biri; selain itu bayang batu yang herot
  const lump = 'M-280 330C-330 240 -250 200 -230 130C-250 60 -160 30 -130 -30C-120 -90 -30 -90 0 -130C40 -170 110 -150 130 -90C190 -70 170 10 200 60C250 110 240 180 270 240C290 290 270 330 270 330Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k397w" gradientUnits="userSpaceOnUse" cx={1060 - (1 - q) * 200} cy={480 - (1 - q) * 100} r={1150}><stop offset="0" stopColor="#fff6e4" /><stop offset="0.45" stopColor="#e6d3b4" /><stop offset="1" stopColor="#8a7458" /></radialGradient><linearGradient id="k397f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b89c78" /><stop offset="1" stopColor="#6a543c" /></linearGradient><radialGradient id="k397l"><stop offset="0" stopColor="#ffffff" /><stop offset="0.2" stopColor="#fff0c4" stopOpacity="0.8" /><stop offset="1" stopColor="#ffdf9a" stopOpacity="0" /></radialGradient><linearGradient id="k397p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#b8a486" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k397w)" />{Array.from({length: 70}, (_, i) => <path key={i} d={`M${(i * 271) % 1920} ${(i * 149) % 840}q20 ${(i % 5) - 2} ${40 + (i % 6) * 14} 0`} stroke="#fff" strokeOpacity={0.12} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      {/* bayang pada dinding */}
      <g transform={`translate(${WX + (1 - q) * 210} 510) matrix(${sx} 0 ${-sk} ${sy} 0 ${(1 - q) * 110})`}>
        <g opacity={S(q * 1.5 - 0.35)}>{[14, 7].map((w) => <path key={w} d={RAM} fill="#4a3a2c" stroke="#4a3a2c" strokeWidth={w * (1 + blurry * 3)} strokeLinejoin="round" opacity={0.2} />)}<path d={RAM} fill="#3a2c20" opacity={0.8} /><path d={HOLE} stroke="#e6d3b4" strokeOpacity={0.85} strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        <g opacity={1 - S(q * 1.7 - 0.25)}><path d={lump} fill="#4a3a2c" stroke="#4a3a2c" strokeWidth={34} strokeLinejoin="round" opacity={0.22} /><path d={lump} fill="#3a2c20" opacity={0.6} /></g></g>
      <rect y={840} width={W} height={240} fill="url(#k397f)" /><rect y={836} width={W} height={13} fill="#d9c3a0" /><path d={`M560 900L${1000 + (1 - q) * 100} 846H${1500 + (1 - q) * 280}L900 940Z`} fill="#2f2216" opacity={0.42} />
      {/* alas pameran */}
      <ellipse cx={680} cy={1036} rx={330} ry={26} fill="#2f2216" opacity={0.5} /><path d="M430 860H930V1034H430Z" fill="url(#k397p)" /><path d="M410 836H950V868H410Z" fill="#fffaf0" /><path d="M410 868H950V878H410Z" fill="#a8947a" />
      <g transform="translate(680 836)">{ROCK.map((k, i) => <g key={i} transform={`translate(${k.x} ${k.y}) rotate(${k.a})`}><path d={k.d} fill={`hsl(${30 + k.c * 14} ${14 + k.c * 12}% ${46 + k.c * 16}%)`} /><path d={k.d} fill="#2a1e14" opacity={0.32} transform={`translate(${k.w * 0.13} ${k.h * 0.16}) scale(0.9)`} /><path d={k.d} fill={`hsl(${34 + k.c * 14} ${18 + k.c * 12}% ${60 + k.c * 14}%)`} transform={`translate(${-k.w * 0.08} ${-k.h * 0.12}) scale(0.84)`} /><path d={`M${-k.w * 0.7} ${-k.h * 0.1}Q${-k.w * 0.6} ${-k.h * 0.7} ${-k.w * 0.1} ${-k.h * 0.74}`} stroke="#fff6e0" strokeWidth={7} strokeOpacity={0.35 + q * 0.45} fill="none" strokeLinecap="round" /><path d={`M${-k.w * 0.2} ${k.h * 0.1}l${k.w * 0.3} ${k.h * 0.2}l${k.w * 0.24} ${-k.h * 0.1}`} stroke="#5a4632" strokeOpacity={0.4} strokeWidth={4} fill="none" /></g>)}</g>
      {/* lampu bergerak: pancaran ke arah batu */}
      <path d={`M${lx} ${ly - 24}L720 480L720 836L${lx} ${ly + 24}Z`} fill="#fff3cf" opacity={0.18} /><g transform={`translate(${lx} ${ly})`}><circle r={250} fill="url(#k397l)" /><circle r={36} fill="#fff" /></g>
      {Array.from({length: 26}, (_, i) => { const p = (t + i / 26) % 1; return <circle key={i} cx={360 + ((i * 97) % 700) + wave(t, 1, i * 0.1) * 26} cy={760 - p * 420} r={1.6 + (i % 3)} fill="#fff6dc" opacity={Math.sin(p * Math.PI) * 0.75} />; })}
    </svg>
  );
};
