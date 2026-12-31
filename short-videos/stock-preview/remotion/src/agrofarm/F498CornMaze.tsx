import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tegak atas: sesat ladang jagung waktu malam, cahaya kuning menyusuri laluan betul dari pintu masuk ke keluar. */
const N = 13, S = 72, OX = 110, OY = 72; // sel
const MZ = (() => { // backtracker deterministik; dinding = tepi antara sel
  const r = mulberry32(4980), open = new Set<string>(), seen = new Set(['0,6']), st: [number, number][] = [[0, 6]], par: Record<string, string> = {}, key = (a: number, b: number) => `${a},${b}`;
  while (st.length) { const [x, y] = st[st.length - 1], nb = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).map(([a, b]) => [x + a, y + b] as [number, number]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !seen.has(key(a, b))); if (!nb.length) { st.pop(); continue; } const [a, b] = nb[Math.floor(r() * nb.length)]; seen.add(key(a, b)); par[key(a, b)] = key(x, y); open.add(`${key(x, y)}|${key(a, b)}`); open.add(`${key(a, b)}|${key(x, y)}`); st.push([a, b]); }
  const path: [number, number][] = []; let k: string | undefined = key(N - 1, 4); while (k) { path.unshift(k.split(',').map(Number) as [number, number]); k = par[k]; }
  const deg = (x: number, y: number) => ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).filter(([a, b]) => open.has(`${key(x, y)}|${key(x + a, y + b)}`)).length;
  const W1: [number, number, number, number][] = [];
  for (let y = 0; y <= N; y++) for (let x = 0; x < N; x++) if (y === 0 || y === N || !open.has(`${key(x, y - 1)}|${key(x, y)}`)) W1.push([x, y, x + 1, y]);
  for (let x = 0; x <= N; x++) for (let y = 0; y < N; y++) { if ((x === 0 && y === 6) || (x === N && y === 4)) continue; if (x === 0 || x === N || !open.has(`${key(x - 1, y)}|${key(x, y)}`)) W1.push([x, y, x, y + 1]); }
  const dead: [number, number][] = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (deg(x, y) === 1 && !(x === 0 && y === 6) && !(x === N - 1 && y === 4)) dead.push([x, y]);
  return {path, W1, dead};
})();
const P = (x: number, y: number): [number, number] => [OX + (x + 0.5) * S, OY + (y + 0.5) * S];
const PTS: [number, number][] = [[-420, P(0, 6)[1]], ...MZ.path.map(([x, y]) => P(x, y)), [P(N, 4)[0], P(N, 4)[1]], [P(N, 4)[0] + 120, P(N, 4)[1] + 60], [1330, 560], [1500, 700], [1560, 1130], [1560, 1900]];
const D = `M${PTS.map((p) => p.join(' ')).join('L')}`, LEN = PTS.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - PTS[i][0], p[1] - PTS[i][1]), 0);
const CORN = (() => { const r = mulberry32(8), o: {x: number; y: number; a: number; s: number; c: number; k: boolean}[] = []; for (const [a, b, c, d] of MZ.W1) for (let i = 0; i < 4; i++) { const u = (i + 0.5) / 4; o.push({x: OX + (a + (c - a) * u) * S + (r() - 0.5) * 9, y: OY + (b + (d - b) * u) * S + (r() - 0.5) * 9, a: r() * 360, s: 0.86 + r() * 0.34, c: Math.floor(r() * 3), k: r() > 0.62}); } return o; })();
const along = (d: number): [number, number] => { let q = d; for (let i = 0; i < PTS.length - 1; i++) { const l = Math.hypot(PTS[i + 1][0] - PTS[i][0], PTS[i + 1][1] - PTS[i][1]); if (q <= l) return [PTS[i][0] + ((PTS[i + 1][0] - PTS[i][0]) * q) / l, PTS[i][1] + ((PTS[i + 1][1] - PTS[i][1]) * q) / l]; q -= l; } return PTS[PTS.length - 1]; };
const LC = [['#2f7a3f', '#5fb04a'], ['#256a3a', '#4a9a44'], ['#3a8a45', '#7ac25a']];
const FI = (() => { const r = mulberry32(17); return Array.from({length: 34}, () => ({x: r() * W, y: r() * H, p: r(), k: 1 + Math.floor(r() * 3), q: r()})); })();

export const F498CornMaze: React.FC = () => {
  const t = useT(), C = 3, spd = LEN / C, trail = 520, heads = Array.from({length: C}, (_, i) => (i + t) * spd);
  const pts = heads.map((h) => along(h));
  return (
    <AbsoluteFill style={{background: '#0f2a24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.5" r="0.85"><stop offset="0" stopColor="#1f4a3a" /><stop offset="1" stopColor="#0a1c1c" /></radialGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#fff0b0" stopOpacity="0.85" /><stop offset="0.3" stopColor="#ffc94a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffb02e" stopOpacity="0" /></radialGradient>
          <g id="cn"><path d="M0 -3C10 -10 22 -10 34 -2C22 4 10 6 0 3Z" /><path d="M0 -3C10 -10 22 -10 34 -2C22 4 10 6 0 3Z" transform="rotate(122)" /><path d="M0 -3C10 -10 20 -9 31 -1C20 4 10 6 0 3Z" transform="rotate(238)" /></g>
          <g id="c2"><path d="M0 -3C8 -8 17 -8 27 -1C17 3 8 5 0 3Z" transform="rotate(58)" /><path d="M0 -3C8 -8 17 -8 27 -1C17 3 8 5 0 3Z" transform="rotate(178)" /><path d="M0 -3C8 -8 17 -8 27 -1C17 3 8 5 0 3Z" transform="rotate(300)" /></g>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* ladang luar: baris lembut di kanan */}
        <g opacity={0.5}>{Array.from({length: 15}, (_, i) => <path key={i} d={`M${1180 + i * 62} -20C${1230 + i * 60} 300 ${1160 + i * 66} 700 ${1240 + i * 60} 1100`} stroke={i % 2 ? '#1d5240' : '#17443a'} strokeWidth={24} fill="none" />)}</g>
        <rect x={OX - 34} y={OY - 34} width={N * S + 68} height={N * S + 68} rx={26} fill="#0a1f1a" opacity={0.7} /><rect x={OX - 6} y={OY - 6} width={N * S + 12} height={N * S + 12} fill="#7a5a34" /><rect x={OX - 6} y={OY - 6} width={N * S + 12} height={N * S + 12} fill="#1c2f34" opacity={0.45} />
        {Array.from({length: 160}, (_, i) => <ellipse key={i} cx={OX + ((i * 131) % (N * S))} cy={OY + ((i * 77) % (N * S))} rx={9 + (i % 4) * 3} ry={5} fill={i % 2 ? '#8f6c40' : '#4a3a2a'} opacity={0.35} transform={`rotate(${i * 40} ${OX + ((i * 131) % (N * S))} ${OY + ((i * 77) % (N * S))})`} />)}
        {/* laluan: tanah + cahaya */}
        <path d={D} stroke="#8a6a3c" strokeWidth={34} fill="none" strokeLinejoin="round" opacity={0.55} /><path d={D} stroke="#ffd98a" strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="2 22" opacity={0.75} />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={210} fill="url(#g)" opacity={0.75} />)}
        {[[46, 0.14, 1], [26, 0.32, 0.8], [11, 1, 0.62]].map(([w, o, l], j) => <g key={j}>{heads.map((h, i) => <path key={i} d={D} stroke={j === 2 ? '#fff3c0' : '#ffc23a'} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${trail * l} ${LEN * 3}`} strokeDashoffset={trail * l - h} opacity={o} />)}</g>)}
        {/* tanglung di jalan mati */}
        {MZ.dead.filter((_, i) => i % 3 === 0).map(([x, y], i) => { const [a, b] = P(x, y), q = 0.75 + 0.25 * wave(t, 2 + (i % 2), i * 0.23); return <g key={i}><circle cx={a} cy={b} r={62} fill="url(#g)" opacity={0.42 * q} />{[-8, 8, 0].map((d, k) => <ellipse key={k} cx={a + d} cy={b} rx={k > 1 ? 7 : 9} ry={13} fill={k > 1 ? '#ffb347' : '#e0702a'} />)}<circle cx={a} cy={b} r={4.5} fill="#5a8a3a" /></g>; })}
        {/* jagung */}
        {CORN.map((c, i) => <ellipse key={`s${i}`} cx={c.x + 9} cy={c.y + 13} rx={30} ry={25} fill="#04120f" opacity={0.42} />)}
        {CORN.map((c, i) => { const n = Math.max(...pts.map((p) => Math.max(0, 1 - Math.hypot(p[0] - c.x, p[1] - c.y) / 190))), sw = 5 * wave(t, 2, -c.x / 700 - c.y / 1100); return <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a + sw}) scale(${c.s})`}><use href="#cn" fill={LC[c.c][0]} /><use href="#c2" fill={LC[c.c][1]} />{n > 0.05 && <g opacity={n * 0.8}><use href="#cn" fill="#e8d95c" /></g>}{c.k && <g><ellipse rx={9} ry={5.4} fill="#f2c23a" /><path d="M-6 0H6" stroke="#c98a1c" strokeWidth={2} strokeDasharray="2 2" /></g>}</g>; })}
        {pts.map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]})`}><circle r={17} fill="#fff8dc" /><circle r={26 + 5 * wave(t, 12, i / 3)} fill="none" stroke="#ffe08a" strokeWidth={4} opacity={0.8} /></g>)}
        {FI.map((f, i) => { const o = Math.max(0, wave(t, f.k, f.p)); return <circle key={i} cx={f.x + 40 * wave(t, 1, f.q)} cy={f.y + 30 * wave(t, 1, f.q + 0.3)} r={3.4} fill="#e8ff9a" opacity={0.8 * o} />; })}
      </svg>
    </AbsoluteFill>
  );
};
