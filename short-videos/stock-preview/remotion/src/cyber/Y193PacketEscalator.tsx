import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Atrium surreal: eskalator bersilang dalam perspektif mengangkut kiub paket naik dan turun tanpa henti. */
const F = 1500, CY = 540;
// kamera di hadapan, x kanan, y atas, z ke dalam
const P = (x: number, y: number, z: number): [number, number] => { const k = F / (F + z); return [960 + x * k, CY - y * k]; };
const q = (...p: [number, number, number][]) => p.map((v) => P(...v).map((n) => n.toFixed(1)).join(',')).join(' ');
const mix = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => { const p = (c: string) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return Math.round(p(a) + (p(b) - p(a)) * k).toString(16).padStart(2, '0'); }).join('');
type E = {x0: number; y0: number; x1: number; y1: number; z: number; dir: 1 | -1; c: string; n: number};
const ES: E[] = [
  {x0: -1500, y0: 700, x1: 500, y1: -330, z: 1500, dir: 1, c: '#2f9d97', n: 26}, {x0: 1700, y0: 560, x1: -300, y1: -480, z: 1000, dir: -1, c: '#f2917a', n: 26},
  {x0: -1300, y0: 300, x1: 700, y1: -640, z: 520, dir: -1, c: '#1f7f83', n: 26}, {x0: 1250, y0: 40, x1: -420, y1: -760, z: 120, dir: 1, c: '#e8745f', n: 22},
];
const DW = 200;

export const Y193PacketEscalator: React.FC = () => {
  const t = useT();
  const esc = (e: E, k: number) => {
    const fog = Math.min(0.72, e.z / 2300), cl = (c: string) => mix(c, '#fbd9c6', fog), sx = (e.x1 - e.x0) / e.n, sy = (e.y1 - e.y0) / e.n, z0 = e.z, z1 = e.z + DW, off = (((e.dir * t * 8) % 1) + 1) % 1;
    const at = (u: number): [number, number] => [e.x0 + (e.x1 - e.x0) * u, e.y0 + (e.y1 - e.y0) * u], up = 118;
    const steps = Array.from({length: e.n + 1}, (_, i) => i - 1 + off).filter((i) => i > -1 && i < e.n);
    const [ax, ay] = at(0), [bx, by] = at(1);
    return (
      <g key={k}>
        {/* badan bawah + dinding belakang */}
        <polygon points={q([ax, ay - 20, z0], [bx, by - 20, z0], [bx, by - 130, z0], [ax, ay - 130, z0])} fill={cl(mix(e.c, '#0d3440', 0.35))} /><polygon points={q([ax, ay + up, z1], [bx, by + up, z1], [bx, by - 20, z1], [ax, ay - 20, z1])} fill={cl('#dff3ee')} opacity={0.55} /><path d={`M${P(ax, ay + up, z1).join(' ')}L${P(bx, by + up, z1).join(' ')}`} stroke={cl('#17323c')} strokeWidth={13 * F / (F + z1)} strokeLinecap="round" />
        {/* anak tangga */}
        {steps.map((i) => { const x = e.x0 + sx * i, y = e.y0 + sy * i, nx = x + sx; return <g key={i}><polygon points={q([x, y, z0], [nx, y, z0], [nx, y, z1], [x, y, z1])} fill={cl('#eef4f3')} /><polygon points={q([nx, y, z0], [nx, y + sy, z0], [nx, y + sy, z1], [nx, y, z1])} fill={cl('#7f9aa0')} /><polygon points={q([x, y, z0], [nx, y, z0], [nx, y + sy, z0], [x, y + sy * 1, z0])} fill={cl('#a9bfc2')} /><path d={`M${P(x, y, z0 + 4).join(' ')}L${P(nx, y, z0 + 4).join(' ')}`} stroke={cl('#ffd166')} strokeWidth={3} /></g>; })}
        {/* kiub: satu setiap 4 anak tangga; anjakan 8 anak tangga setiap gelung = 2 kiub, warna berselang */}
        {Array.from({length: Math.ceil(e.n / 4) + 4}, (_, i) => { const p = i * 4 - 8 + e.dir * (t * 8); const s = p < -2 ? p + (Math.ceil(e.n / 4) + 4) * 4 : p; const cyc = (Math.ceil(e.n / 4) + 4) * 4, j = (((p + 6) % cyc) + cyc) % cyc - 6; void s; if (j < -1 || j > e.n - 1) return null; const x = e.x0 + sx * (j + 0.5), yy = e.y0 + sy * Math.round(j * 1e6) / 1e6, y = yy, h = 74, w = 37, zc = z0 + DW / 2, c = cl(i % 2 ? '#ffd166' : '#ffffff'); const lit = i % 2 ? '#e0a53a' : '#c9dcdc'; return <g key={`c${i}`}><polygon points={q([x - w, y + h, zc - w], [x + w, y + h, zc - w], [x + w, y + h, zc + w], [x - w, y + h, zc + w])} fill={mix(c, '#ffffff', 0.4)} /><polygon points={q([x - w, y, zc - w], [x + w, y, zc - w], [x + w, y + h, zc - w], [x - w, y + h, zc - w])} fill={c} />{x < 0 ? <polygon points={q([x + w, y, zc - w], [x + w, y, zc + w], [x + w, y + h, zc + w], [x + w, y + h, zc - w])} fill={cl(lit)} /> : <polygon points={q([x - w, y, zc - w], [x - w, y, zc + w], [x - w, y + h, zc + w], [x - w, y + h, zc - w])} fill={cl(lit)} />}<polygon points={q([x - 9, y, zc - w - 1], [x + 9, y, zc - w - 1], [x + 9, y + h, zc - w - 1], [x - 9, y + h, zc - w - 1])} fill={cl(i % 2 ? '#c4842a' : '#2f9d97')} opacity={0.75} /></g>; })}
        {/* kaca depan + rel tangan */}
        <polygon points={q([ax, ay + up, z0], [bx, by + up, z0], [bx, by - 20, z0], [ax, ay - 20, z0])} fill="#e9fbf6" opacity={0.2} /><path d={`M${P(ax, ay + up, z0).join(' ')}L${P(bx, by + up, z0).join(' ')}`} stroke={cl('#17323c')} strokeWidth={21 * F / (F + z0)} strokeLinecap="round" /><path d={`M${P(ax, ay + up + 4, z0).join(' ')}L${P(bx, by + up + 4, z0).join(' ')}`} stroke={cl('#5f8a90')} strokeWidth={5} strokeDasharray="60 52" strokeDashoffset={-e.dir * t * 1120} /><path d={`M${P(ax, ay - 22, z0).join(' ')}L${P(bx, by - 22, z0).join(' ')}`} stroke={cl(e.c)} strokeWidth={30 * F / (F + z0)} /><path d={`M${P(ax, ay - 14, z0).join(' ')}L${P(bx, by - 14, z0).join(' ')}`} stroke="#fff" strokeWidth={4} opacity={0.5} />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#fbd9c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9da" /><stop offset=".55" stopColor="#f9cdb7" /><stop offset="1" stopColor="#cfe0d6" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fffdf4" /><stop offset=".45" stopColor="#fff3dc" stopOpacity=".7" /><stop offset="1" stopColor="#fff3dc" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lengkung atrium */}
        {[2900, 2400, 1900].map((z, i) => <g key={z}>{[-2, -1, 0, 1, 2].map((k) => { const x = k * 1000, a = P(x - 400, -900, z), b = P(x + 400, -900, z), c = P(x + 400, 420, z), d = P(x - 400, 420, z), r = (c[0] - d[0]) / 2; return <path key={k} d={`M${a.join(' ')}V${d[1]}A${r} ${r} 0 0 1 ${c[0]} ${c[1]}V${b[1]}Z`} fill="none" stroke={['#f6bfa8', '#eeb09a', '#e4a08b'][i]} strokeWidth={14 + i * 7} opacity={0.7} />; })}</g>)}
        <circle cx={960} cy={330} r={430 + 14 * wave(t, 1)} fill="url(#sn)" /><circle cx={960} cy={330} r={150} fill="#fffdf4" />
        {ES.map(esc)}
        {Array.from({length: 16}, (_, i) => { const a = i * 0.618 % 1, u = (t + a) % 1; return <circle key={i} cx={a * W + Math.sin(TAU * (t + a)) * 40} cy={1100 - u * 1200} r={3 + (i % 4)} fill="#fff" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
