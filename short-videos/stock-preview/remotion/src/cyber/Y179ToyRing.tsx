import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik mainan: kereta api kecil membawa paket mengelilingi gelang pelayan di atas permaidani. */
const P = (x: number, y: number, z = 0): [number, number] => [960 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const pts = (a: number[][]) => a.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const R = 430;
const mix = (c: string, k: number) => { const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return `rgb(${v.map((q) => Math.round(k > 0 ? q + (255 - q) * k : q * (1 + k))).join(',')})`; };
/** Kotak berputar pada satah lantai: pusat, separuh panjang/lebar, sudut. */
const RBox: React.FC<{x: number; y: number; z: number; l: number; w: number; h: number; a: number; c: string}> = ({x, y, z, l, w, h, a, c}) => {
  const co = Math.cos(a), si = Math.sin(a), q = [[l, w], [-l, w], [-l, -w], [l, -w]].map(([p, r]) => [x + p * co - r * si, y + p * si + r * co]);
  const f = q.map((p, i) => { const n = q[(i + 1) % 4], mx = (p[0] + n[0]) / 2 - x, my = (p[1] + n[1]) / 2 - y; return {i, p, n, v: mx + my, s: mx - my, m: Math.hypot(mx, my)}; }).filter((e) => e.v > 0.01).sort((s, e) => s.v - e.v);
  return <g>{f.map((e) => <polygon key={e.i} points={pts([[...e.p, z], [...e.n, z], [...e.n, z + h], [...e.p, z + h]])} fill={mix(c, -0.26 + (-e.s / e.m) * 0.13)} />)}<polygon points={pts(q.map((p) => [...p, z + h]))} fill={mix(c, 0.2)} /></g>;
};
const SV = Array.from({length: 6}, (_, i) => ({a: (i / 6) * TAU + 0.26, c: ['#ff6b5e', '#4d96ff', '#ffd23f', '#38c793', '#ff9f45', '#a57bff'][i]}));
const CARS = [{d: 0, c: '#e63946', loco: true}, {d: 0.31, c: '#ffd23f'}, {d: 0.58, c: '#4d96ff'}, {d: 0.85, c: '#38c793'}];

export const Y179ToyRing: React.FC = () => {
  const t = useT();
  const ring = (r: number, z = 0, n = 72) => Array.from({length: n}, (_, i) => [Math.cos((i / n) * TAU) * r, Math.sin((i / n) * TAU) * r, z]);
  type Item = {k: string; y: number; el: React.ReactNode};
  const items: Item[] = [];
  SV.forEach((s, i) => { const r = R + 175, x = Math.cos(s.a) * r, y = Math.sin(s.a) * r, hot = Math.max(0, ...[0, 1].map((k) => { const d = (((t + k / 2) * TAU - 0.4 - s.a) % TAU + TAU) % TAU; return Math.exp(-((Math.min(d, TAU - d) / 0.4) ** 2)); })); items.push({k: `s${i}`, y: x + y, el: <g><polygon points={pts(ring(74).map(([p, q]) => [x + p * 1.1 + 18, y + q * 1.1 + 18]))} fill="#1b2a4a" opacity={0.2} /><RBox x={x} y={y} z={0} l={62} w={62} h={24} a={0} c="#e9edf5" /><RBox x={x} y={y} z={24} l={52} w={52} h={120 + hot * 9} a={0} c={s.c} />{[0, 1, 2].map((k) => <g key={k}><polygon points={pts([[x - 40, y + 52, 40 + k * 34], [x + 40, y + 52, 40 + k * 34], [x + 40, y + 52, 62 + k * 34], [x - 40, y + 52, 62 + k * 34]])} fill="#fff" opacity={0.85} /><polygon points={pts([[x + 10 + 6, y + 52, 46 + k * 34], [x + 30, y + 52, 46 + k * 34], [x + 30, y + 52, 57 + k * 34], [x + 16, y + 52, 57 + k * 34]])} fill={hot > 0.3 ? '#38c793' : '#ffb347'} opacity={0.4 + 0.6 * Math.max(0, wave(t, 4 + k, i * 0.2))} /></g>)}<RBox x={x} y={y} z={144 + hot * 9} l={30} w={30} h={16} a={0} c="#ffffff" /></g>}); });
  [0, 1].forEach((tr) => CARS.forEach((c, i) => { const a = (t + tr / 2) * TAU - c.d, x = Math.cos(a) * R, y = Math.sin(a) * R, h = a + Math.PI / 2, f = (d: number, s = 0): [number, number] => [x + Math.cos(h) * d - Math.sin(h) * s, y + Math.sin(h) * d + Math.cos(h) * s];
    items.push({k: `c${tr}${i}`, y: x + y, el: <g><polygon points={pts([[56, 36], [-56, 36], [-56, -36], [56, -36]].map(([l, w]) => { const q = f(l, w); return [q[0] + 12, q[1] + 12]; }))} fill="#1b2a4a" opacity={0.25} /><RBox x={x} y={y} z={9} l={54} w={31} h={15} a={h} c="#3a4663" />
      {c.loco ? <g>{(() => { const b = f(-26), n = f(20), ch = f(34), parts = [{q: b, e: <RBox key="b" x={b[0]} y={b[1]} z={24} l={25} w={30} h={66} a={h} c={c.c} />}, {q: n, e: <RBox key="n" x={n[0]} y={n[1]} z={24} l={31} w={23} h={38} a={h} c={c.c} />}, {q: ch, e: <RBox key="c" x={ch[0]} y={ch[1]} z={62} l={9} w={9} h={26} a={h} c="#ffd23f" />}]; return parts.sort((p, q) => p.q[0] + p.q[1] - q.q[0] - q.q[1] || 0).map((p) => p.e); })()}{(() => { const b = f(-26); return <RBox x={b[0]} y={b[1]} z={90} l={31} w={35} h={9} a={h} c="#ffffff" />; })()}{[0, 1, 2].map((k) => { const u = (t * 12 + k / 3) % 1, q = f(34 - u * 60), s = P(q[0], q[1], 96 + u * 90); return <circle key={k} cx={s[0]} cy={s[1]} r={8 + u * 20} fill="#fff" opacity={(1 - u) * 0.85} />; })}</g>
        : <g><RBox x={x} y={y} z={24} l={48} w={29} h={16} a={h} c={c.c} />{[-22, 22].map((d) => { const q = f(d); return <RBox key={d} x={q[0]} y={q[1]} z={36 + Math.abs(wave(t, 12, i * 0.3 + d * 0.01)) * 3} l={17} w={17} h={34} a={h + 0.1 * d / 22} c={d > 0 ? '#ffffff' : '#ff9f45'} />; })}</g>}</g>}); }));
  // isyarat di tengah
  items.push({k: 'hub', y: 0, el: <g><RBox x={0} y={0} z={0} l={96} w={96} h={22} a={0} c="#e9edf5" /><RBox x={0} y={0} z={22} l={64} w={64} h={66} a={0} c="#4d5f8f" /><RBox x={0} y={0} z={88} l={10} w={10} h={90} a={0} c="#e9edf5" />{[0, 1, 2].map((k) => { const u = (t * 2 + k / 3) % 1, c = P(0, 0, 186); return <ellipse key={k} cx={c[0]} cy={c[1]} rx={20 + u * 150} ry={(20 + u * 150) * 0.56} fill="none" stroke="#38c793" strokeWidth={9 * (1 - u)} opacity={1 - u} />; })}<circle cx={P(0, 0, 186)[0]} cy={P(0, 0, 186)[1]} r={19} fill="#38c793" /><circle cx={P(0, 0, 186)[0] - 6} cy={P(0, 0, 186)[1] - 6} r={6} fill="#fff" /></g>});
  return (
    <AbsoluteFill style={{background: '#8fd3e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9e2ef" /><stop offset="1" stopColor="#63b4d6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <polygon points={pts(ring(780).map(([x, y]) => [x + 16, y + 16]))} fill="#2d6f94" opacity={0.3} />{[[780, '#fff4dc'], [748, '#ff8f7a'], [716, '#fff4dc'], [330, '#cdeccd'], [300, '#fff4dc'], [180, '#ffd98a']].map(([r, c]) => <polygon key={r} points={pts(ring(+r))} fill={String(c)} />)}
        {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU; return <path key={i} d={`M${P(Math.cos(a) * 780, Math.sin(a) * 780).join(' ')}L${P(Math.cos(a) * 812, Math.sin(a) * 812).join(' ')}`} stroke="#fff4dc" strokeWidth={9} strokeLinecap="round" />; })}
        {/* rel */}
        {Array.from({length: 60}, (_, i) => { const a = (i / 60) * TAU, c = [Math.cos(a), Math.sin(a)]; return <path key={i} d={`M${P(c[0] * (R - 44), c[1] * (R - 44)).join(' ')}L${P(c[0] * (R + 44), c[1] * (R + 44)).join(' ')}`} stroke="#b9824e" strokeWidth={13} strokeLinecap="round" />; })}{[R - 25, R + 25].map((r) => <g key={r} fill="none"><polygon points={pts(ring(r, 0))} stroke="#5c6f93" strokeWidth={9} /><polygon points={pts(ring(r, 5))} stroke="#dbe4f2" strokeWidth={5} /></g>)}
        {items.sort((a, b) => a.y - b.y).map((i) => <g key={i.k}>{i.el}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
