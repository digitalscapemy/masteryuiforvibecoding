import React from 'react';
import {H, useT, W} from '../lib';

/** Isometrik: vial bergerak satu petak sekali, muncung turun mengisi, penutup ditekan. 5 langkah setiap loop. */
const C = Math.cos(Math.PI / 6), S = 0.5, OX = 830, OY = 700;
const iso = (x: number, y: number, z = 0) => [OX + (x - y) * C, OY + (x + y) * S - z];
const P = (pts: number[][]) => 'M' + pts.map((p) => { const q = iso(p[0], p[1], p[2]); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, a, b, h, c}) => (
  <g><path d={P([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} /><path d={P([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} /><path d={P([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} /></g>
);
const step = 150, N = 5;
const WH: [string, string, string] = ['#ffffff', '#d3ebe4', '#b3d8ce'], MN: [string, string, string] = ['#7fd6bd', '#4fb39a', '#3a937d'], DK: [string, string, string] = ['#33565a', '#24434a', '#1a343b'], CO: [string, string, string] = ['#ff9f7e', '#ee7a5b', '#cf5e45'];
const Vial: React.FC<{x: number; fill: number; cap: number}> = ({x, fill, cap}) => {
  const [a, b] = iso(x, 0, 60), rx = 33, ry = 18, h = 92;
  return (
    <g transform={`translate(${a} ${b})`}>
      <ellipse cx={8} cy={4} rx={40} ry={21} fill="#1d5148" opacity={0.28} />
      {fill > 0.01 && <g><path d={`M${-rx + 3} ${-h * 0.8 * fill}V0A${rx - 3} ${ry - 2} 0 0 0 ${rx - 3} 0V${-h * 0.8 * fill}Z`} fill="#56b9e6" opacity={0.85} /><ellipse cy={-h * 0.8 * fill} rx={rx - 3} ry={ry - 2} fill="#a9e2fb" /></g>}
      <path d={`M${-rx} ${-h}V0A${rx} ${ry} 0 0 0 ${rx} 0V${-h}Q${rx} ${-h - 16} 17 ${-h - 22}V${-h - 38}H-17V${-h - 22}Q${-rx} ${-h - 16} ${-rx} ${-h}Z`} fill="#e9fbff" fillOpacity={0.38} stroke="#8fc4c6" strokeWidth={2.5} />
      <path d={`M-22 ${-h + 4}V-8`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
      <ellipse cy={-h - 38} rx={17} ry={8} fill="#bfe3e2" stroke="#8fc4c6" strokeWidth={2} />
      {cap > 0 && <g transform={`translate(0 ${-h - 38 - (1 - cap) * 60})`} opacity={Math.min(1, cap * 4)}><path d="M-22 -14V8A22 11 0 0 0 22 8V-14Z" fill="#e2694b" /><ellipse cy={-14} rx={22} ry={11} fill="#ffab8c" /></g>}
    </g>
  );
};

export const D304FillingLine: React.FC = () => {
  const t = useT(), g = t * N, k = Math.floor(g), f = g - k, ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const mv = ease((f - 0.62) / 0.38), dn = ease(f / 0.16) * (1 - ease((f - 0.46) / 0.14)), pour = Math.max(0, Math.min(1, (f - 0.14) / 0.32));
  const vials = Array.from({length: 17}, (_, i) => i - 4).map((i) => ({i, x: -780 + i * step + mv * step}));
  const [nx, ny] = iso(-780 + 5 * step, 0, 60);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eafaf4" /><stop offset="1" stopColor="#b9e6d8" /></linearGradient>
        <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {Array.from({length: 15}, (_, i) => <g key={i} stroke="#fff" strokeWidth={2.5} opacity={0.6}><path d={P([[-1400 + i * 200, -1300], [-1400 + i * 200, 1300]])} /><path d={P([[-1400, -1300 + i * 200], [1400, -1300 + i * 200]])} /></g>)}
      {/* bayang talian */}
      <path d={P([[-1200, 100, -170], [1250, 100, -170], [1250, 250, -170], [-1200, 250, -170]])} fill="#2b7566" opacity={0.16} />
      {/* mesin belakang */}
      <Box x={-330} y={-330} z={-170} a={560} b={190} h={330} c={WH} />
      <path d={P([[-290, -140, 40], [-60, -140, 40], [-60, -140, 130], [-290, -140, 130]])} fill="#1f4850" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const h = 20 + 50 * Math.abs(Math.sin(Math.PI * (g / 1 + i * 0.19))); return <path key={i} d={P([[-272 + i * 34, -139, 52], [-252 + i * 34, -139, 52], [-252 + i * 34, -139, 52 + h], [-272 + i * 34, -139, 52 + h]])} fill={i % 2 ? '#7fe3c8' : '#ffb08f'} />; })}
      {[0, 1, 2].map((i) => { const [a, b] = iso(40 + i * 60, -140, 90); return <ellipse key={i} cx={a} cy={b} rx={13} ry={17} fill="#ff8e6b" opacity={0.3 + 0.7 * Math.abs(Math.sin(Math.PI * (g + i / 3)))} />; })}
      {/* tangki cecair */}
      {[-240, -90, 60].map((x, i) => { const [a, b] = iso(x, -235, 160), l = 0.5 + 0.14 * Math.sin(Math.PI * 2 * (t + i / 3)); return <g key={i} transform={`translate(${a} ${b})`}><path d="M-58 -150V0A58 31 0 0 0 58 0V-150Z" fill="#dff6f8" opacity={0.75} /><path d={`M-54 ${-150 * l}V0A54 29 0 0 0 54 0V${-150 * l}Z`} fill="#56b9e6" /><ellipse cy={-150 * l} rx={54} ry={29} fill="#a9e2fb" /><path d="M-58 -150V0A58 31 0 0 0 58 0V-150" fill="none" stroke="#8fc4c6" strokeWidth={3} /><ellipse cy={-150} rx={58} ry={31} fill="#f7ffff" stroke="#8fc4c6" strokeWidth={3} /><path d="M-40 -130V-6" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /></g>; })}
      {/* tali sawat */}
      <Box x={-1250} y={-75} z={0} a={2500} b={150} h={58} c={DK} />
      {Array.from({length: 36}, (_, i) => { const x = -1250 + i * (step / 2) + mv * step; return x < 1240 ? <path key={i} d={P([[x, -66, 58], [x + 6, -66, 58], [x + 6, 66, 58], [x, 66, 58]])} fill="#4d7579" /> : null; })}
      {Array.from({length: 9}, (_, i) => <g key={i}><Box x={-1150 + i * 290} y={40} z={-170} a={34} b={34} h={170} c={MN} /></g>)}
      <path d={P([[-1250, 75.5, 30], [1250, 75.5, 30], [1250, 75.5, 42], [-1250, 75.5, 42]])} fill="#7fd6bd" />
      {/* lengan muncung: di belakang vial */}
      <Box x={-60} y={-150} z={160} a={60} b={60} h={150} c={MN} />
      <Box x={-60} y={-150} z={300} a={60} b={180} h={40} c={MN} />
      <Box x={90} y={-150} z={160} a={60} b={60} h={150} c={CO} /><Box x={90} y={-150} z={300} a={60} b={180} h={40} c={CO} />
      {vials.map((v) => { const n = v.i; const fill = n < 5 ? 0 : n === 5 ? pour : 1, cap = n < 6 ? 0 : n === 6 ? ease((f - 0.08) / 0.34) : 1; return <Vial key={n} x={v.x} fill={n === 5 ? fill : fill} cap={cap} />; })}
      {/* muncung */}
      <g transform={`translate(${nx} ${ny - 176 + dn * 38})`}><path d="M-9 -110V-6L0 8L9 -6V-110Z" fill="#8aa7ab" /><path d="M-9 -110V-6" stroke="#fff" strokeWidth={3} /><rect x={-18} y={-120} width={36} height={52} rx={6} fill="#3a937d" /><rect x={-18} y={-120} width={13} height={52} rx={6} fill="#7fd6bd" />{pour > 0 && pour < 1 && <path d={`M0 6V${104 - pour * 52}`} stroke="#56b9e6" strokeWidth={8} strokeLinecap="round" />}</g>
      {(() => { const [a, b] = iso(-780 + 6 * step, 0, 60); return <g transform={`translate(${a} ${b - 200 + 48 * ease(f / 0.42) * (1 - ease((f - 0.44) / 0.16))})`}><rect x={-13} y={-90} width={26} height={74} fill="#8aa7ab" /><rect x={-13} y={-90} width={9} height={74} fill="#fff" /><path d="M-26 -20V2A26 12 0 0 0 26 2V-20Z" fill="#cf5e45" /><ellipse cy={-20} rx={26} ry={12} fill="#ff9f7e" /></g>; })()}
      <rect width={W} height={260} fill="url(#fd)" />
    </svg>
  );
};
