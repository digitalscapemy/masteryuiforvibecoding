import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Pelana unta badwi di atas dirian kayu dalam khemah: tenunan merah hitam, jumbai panjang berayun, cahaya lampu menyapu benang. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const RD = '#b3202c', BK = '#1c1416', CR = '#f5e6c6', OR = '#e6872a', GN = '#2a6b5a';
const Tas: React.FC<{x: number; y: number; l: number; c: string; t: number; ph: number; w?: number}> = ({x, y, l, c, t, ph, w = 1}) => { const sw = wave(t, 2, ph) * 0.09 + wave(t, 3, ph * 1.7) * 0.04, P = Array.from({length: 8}, (_, i): Pt => { const u = i / 7; return [x + Math.sin(sw * u * 1.6) * l * u, y + l * 0.55 * u]; }), e = P[7]; return <g><path d={curve(P, false)} stroke="#1a0d08" strokeWidth={10 * w} fill="none" opacity={0.3} transform="translate(9 8)" /><path d={curve(P, false)} stroke={c} strokeWidth={9 * w} fill="none" /><path d={curve(P, false)} stroke={CR} strokeWidth={9 * w} strokeDasharray="6 12" fill="none" />{[0.35, 0.7].map((u) => { const p = P[Math.round(u * 7)]; return <circle key={u} cx={p[0]} cy={p[1]} r={13 * w} fill={u < 0.5 ? OR : GN} stroke={BK} strokeWidth={3} />; })}<g transform={`translate(${f1(e[0])} ${f1(e[1])}) rotate(${f1(-sw * 110)})`}><circle r={17 * w} fill={BK} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${(i - 5) * 2.4 * w} 10Q${(i - 5) * 4.4 * w} ${l * 0.25} ${(i - 5) * 5.6 * w + wave(t, 3, ph + i * 0.05) * 5} ${l * 0.45}`} stroke={[c, '#d9414a', c, BK][i % 4]} strokeWidth={6 * w} strokeLinecap="round" fill="none" />)}<rect x={-15 * w} y={12} width={30 * w} height={13} rx={5} fill={CR} /></g></g>; };
/** Panel tenun: jalur geometri dalam ruang 400x400. */
const Weave: React.FC<{t: number; o: number}> = ({t, o}) => <g><rect x={-240} y={-260} width={480} height={560} fill={RD} />{[-240, -196, 152, 196].map((x) => <rect key={x} x={x} y={-260} width={44} height={560} fill={x === -240 || x === 196 ? BK : CR} />)}{Array.from({length: 14}, (_, j) => { const y = -250 + j * 42, g = pulse(t, 0.5 + j * 0.028 + o, 0.05); return <g key={j}><path d={`M-218 ${y}l18 21l-18 21l-18 -21ZM218 ${y}l18 21l-18 21l-18 -21Z`} fill={g > 0.3 ? '#ffd98a' : OR} /><path d={`M-190 ${y}h32v14h-32ZM158 ${y + 21}h32v14h-32Z`} fill={BK} />{[-112, -56, 0, 56, 112].map((x, i) => <path key={x} d={(i + j) % 2 ? `M${x} ${y}l26 21l-26 21l-26 -21Z` : `M${x - 22} ${y + 6}h44l-22 30Z`} fill={(i + j) % 2 ? BK : (i * 3 + j) % 5 === 0 ? GN : CR} opacity={0.94} />)}{[-112, 0, 112].map((x) => <circle key={x} cx={x + (j % 2 ? 0 : 56)} cy={y + 21} r={5 + g * 3} fill={g > 0.3 ? '#fff3c8' : OR} />)}</g>; })}{Array.from({length: 70}, (_, i) => <path key={i} d={`M-240 ${-260 + i * 8}H240`} stroke="#000" strokeWidth={1.6} opacity={0.16} />)}</g>;
export const K074CamelSaddle: React.FC = () => {
  const t = useT(), X = 700, fl = 0.93 + 0.04 * wave(t, 7) + 0.03 * wave(t, 11), sw = wave(t, 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={1100} cy={420} r={1250}><stop offset="0" stopColor="#c98a4a" /><stop offset=".5" stopColor="#7a3f22" /><stop offset="1" stopColor="#2a120c" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffe9ae" stopOpacity=".95" /><stop offset=".3" stopColor="#ffb850" stopOpacity=".42" /><stop offset="1" stopColor="#ff9a30" stopOpacity="0" /></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d99a5a" /><stop offset=".5" stopColor="#9c5f30" /><stop offset="1" stopColor="#5a3218" /></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120606" stopOpacity=".55" /><stop offset=".45" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#120606" stopOpacity=".28" /></linearGradient><clipPath id="p1"><path d="M-228 -110C-120 -170 120 -170 228 -110C250 60 256 190 236 300C120 346 -120 346 -236 300C-256 190 -250 60 -228 -110Z" /></clipPath><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a3024" /><stop offset="1" stopColor="#3a120e" /></linearGradient><radialGradient id="fs"><stop offset="0" stopColor="#120606" stopOpacity=".75" /><stop offset="1" stopColor="#120606" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lipatan khemah */}
        {Array.from({length: 12}, (_, i) => { const x = i * 172 - 20; return <path key={i} d={`M960 -120L${x} 860L${x + 172} 860Z`} fill={i % 2 ? '#1a0a08' : '#f0b868'} opacity={i % 2 ? 0.3 : 0.1} />; })}{Array.from({length: 13}, (_, i) => { const x = i * 160, y = 40 + 34 * Math.sin((x / W) * Math.PI); return <g key={i}><path d={`M${x} ${y - 60}H${x + 160}V${y + 20}Q${x + 80} ${y + 66 + sw * 5} ${x} ${y + 20}Z`} fill={i % 2 ? RD : BK} /><path d={`M${x} ${y + 20}Q${x + 80} ${y + 66 + sw * 5} ${x + 160} ${y + 20}`} stroke={CR} strokeWidth={6} fill="none" /><path d={`M${x + 80} ${y - 24}l20 22l-20 22l-20 -22Z`} fill={i % 2 ? CR : OR} /></g>; })}
        {/* permaidani */}
        <path d="M-40 860H1960V1100H-40Z" fill="url(#rg)" />{Array.from({length: 21}, (_, i) => <path key={i} d={`M${i * 100 - 40} 900l50 -26l50 26l-50 26Z`} fill={i % 2 ? CR : OR} opacity={0.72} />)}{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 130 - 60} 1010l65 -40l65 40l-65 40Z`} fill={i % 2 ? BK : GN} opacity={0.85} />)}<path d="M-20 868H1940M-20 942H1940" stroke={CR} strokeWidth={6} />
        <ellipse cx={X} cy={950} rx={440} ry={48} fill="url(#fs)" />
        {/* dirian */}
        <path d={`M${X - 120} 430L${X - 260} 950M${X + 120} 430L${X + 260} 950`} stroke="url(#wd)" strokeWidth={36} strokeLinecap="round" /><path d={`M${X - 226} 850H${X + 226}`} stroke="#7a4824" strokeWidth={26} strokeLinecap="round" />
        {/* bantal belakang + rangka pelana */}
        <g transform={`translate(${X} 470)`}>
          <path d="M-210 -90C-250 -230 -200 -330 -150 -350C-120 -300 -130 -200 -96 -120ZM210 -90C250 -230 200 -330 150 -350C120 -300 130 -200 96 -120Z" fill="url(#wd)" stroke="#3a1c0c" strokeWidth={6} />{[-1, 1].map((s) => <g key={s}><circle cx={s * 152} cy={-354} r={26} fill="#e0a850" stroke="#3a1c0c" strokeWidth={5} /><path d={`M${s * 196} -170L${s * 126} -190M${s * 206} -210L${s * 130} -236M${s * 200} -254L${s * 138} -276`} stroke="#e0a850" strokeWidth={9} /></g>)}
          <path d="M-190 -96C-160 -196 160 -196 190 -96C120 -60 -120 -60 -190 -96Z" fill="#7a1420" stroke={BK} strokeWidth={5} />{[-110, -55, 0, 55, 110].map((x) => <path key={x} d={`M${x} -166Q${x * 1.1} -120 ${x * 1.16} -78`} stroke={CR} strokeWidth={7} strokeDasharray="12 8" fill="none" />)}
          <g clipPath="url(#p1)"><Weave t={t} o={0} /><rect x={-260} y={-280} width={520} height={640} fill="url(#sh)" /></g><path d="M-228 -110C-120 -170 120 -170 228 -110C250 60 256 190 236 300C120 346 -120 346 -236 300C-256 190 -250 60 -228 -110Z" fill="none" stroke={BK} strokeWidth={9} />
          <path d="M-222 -88C-120 -146 120 -146 222 -88" stroke={OR} strokeWidth={13} fill="none" strokeDasharray="4 17" strokeLinecap="round" />
        </g>
        {Array.from({length: 13}, (_, i) => { const u = (i - 6) / 6; return <Tas key={i} x={X + u * 228} y={472 + 304 + (1 - u * u) * 28} l={(i % 2 ? 170 : 215)} c={[RD, OR, BK, GN][i % 4]} t={t} ph={i * 0.06} w={0.92} />; })}
        <Tas x={X - 250} y={390} l={420} c={RD} t={t} ph={0.3} w={1.35} /><Tas x={X + 250} y={390} l={420} c={RD} t={t} ph={0.62} w={1.35} />
        {/* lampu tembaga & teko */}
        <circle cx={1330} cy={620} r={470 * fl} fill="url(#gl)" />
        <g transform="translate(1330 820)"><ellipse cy={60} rx={150} ry={24} fill="url(#fs)" /><path d="M-62 52H62L48 22H-48Z" fill="#a8682a" stroke="#4a2810" strokeWidth={5} /><path d="M-52 22C-84 -40 -84 -130 -40 -176H40C84 -130 84 -40 52 22Z" fill="#c98a3c" stroke="#4a2810" strokeWidth={5} />{[-46, 0, 46].map((x) => <path key={x} d={`M${x - 15} 2V-96Q${x} -142 ${x + 15} -96V2Z`} fill="#fff0b4" opacity={0.75 + 0.2 * fl} stroke="#4a2810" strokeWidth={4} />)}<path d="M-44 -176C-30 -226 30 -226 44 -176Z" fill="#a8682a" stroke="#4a2810" strokeWidth={5} /><circle cy={-236} r={26} fill="none" stroke="#c98a3c" strokeWidth={9} /></g>
        <g transform="translate(1590 872)"><ellipse cy={14} rx={130} ry={20} fill="url(#fs)" /><path d="M-52 10C-86 -40 -60 -100 -26 -124L-32 -186H32L26 -124C60 -100 86 -40 52 10Z" fill="#d9a04a" stroke="#4a2810" strokeWidth={5} /><path d="M-44 -70C-90 -90 -110 -150 -150 -176C-120 -120 -100 -60 -58 -36Z" fill="#d9a04a" stroke="#4a2810" strokeWidth={5} /><path d="M50 -90C110 -110 116 -20 60 -14" stroke="#4a2810" strokeWidth={14} fill="none" /><path d="M-34 -186C-20 -226 20 -226 34 -186Z" fill="#c98a3c" stroke="#4a2810" strokeWidth={5} /><path d="M0 -218V-250" stroke="#4a2810" strokeWidth={6} /><circle cy={-254} r={10} fill="#d9a04a" stroke="#4a2810" strokeWidth={4} /><path d="M-56 -46Q0 -26 56 -46" stroke="#8a5a1c" strokeWidth={6} fill="none" /></g>
        {[0, 1, 2].map((i) => <path key={i} d={'M' + Array.from({length: 14}, (_, k) => `${f1(1440 + i * 8 - k * 3 + Math.sin(k * 0.7 - t * TAU * 2 + i) * k * 1.7)} ${690 - k * 15}`).join('L')} stroke="#fff3dc" strokeWidth={6} fill="none" opacity={0.2} strokeLinecap="round" />)}
        {Array.from({length: 40}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={760 + ((i * 131) % 1100) + Math.sin(u * TAU + i) * 30} cy={900 - ((i * 71) % 400) - u * 260} r={1.4 + (i % 3)} fill="#ffe2a0" opacity={Math.sin(Math.PI * u) * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
