import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;
const iso = (o: number[], s: number, x: number, y: number, z = 0): [number, number] => [o[0] + (x - y) * 0.866 * s, o[1] + (x + y) * 0.5 * s - z * s];
const mt = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} ${-0.866 * s} ${0.5 * s} ${p[0]} ${p[1]})`; };
const Bx = ({o, s = 1, x, y, z = 0, w, d, h, f, l, r, ...p}: any) => { const q = (a: number, b: number, c: number) => iso(o, s, a, b, c); return <g {...p}><polygon points={pts([q(x, y + d, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x, y + d, z)])} fill={l ?? sh(f, -0.16)} /><polygon points={pts([q(x + w, y + d, z + h), q(x + w, y, z + h), q(x + w, y, z), q(x + w, y + d, z)])} fill={r ?? sh(f, -0.34)} /><polygon points={pts([q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)])} fill={f} /></g>; };

const art = (t: number) => {
const o = [1040, 690], s = 1.3, N = 5, u = mod(t) * N, i0 = Math.floor(u), f = u - i0, hk = es((f - 0.3) / 0.5), P = (i: number): number[] => i < N ? [-330 + i * 170, 200 - i * 120, i * 64] : P(0), a = P(i0), b = i0 === N - 1 ? [P(4)[0] + 170, P(4)[1] - 120, 300] : P(i0 + 1), last = i0 === N - 1, bx = lerp(a[0], b[0], hk), by = lerp(a[1], b[1], hk), bz = lerp(a[2], b[2], hk) + Math.sin(Math.PI * cl((f - 0.3) / 0.5)) * 150, al = last ? 1 - seg(f, 0.55, 0.78) : i0 === 0 ? seg(f, 0, 0.12) : 1, dip = (i: number) => (i === i0 ? 10 * Math.sin(Math.PI * cl(f / 0.24)) : 0);
const q = iso(o, s, bx, by, bz + 84), g = iso(o, s, bx, by, lerp(a[2], b[2], hk) + 42);
return <><defs><LG id="bg" c={['#fbf9ff', '#e6defb']} x2={1} /><RG id="ba" x={0.35} y={0.28} r={0.8} c={['#fff9d9', '#ffd02e', '#ef9a00']} /><RG id="gl" c={['rgba(255,214,60,.65)', 'rgba(255,214,60,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />
{[0, 1, 2, 3].map((i) => { const A = P(i), C = P(i + 1), on = i0 > i || (i0 === i && f > 0.5) ? (last ? 1 - seg(f, 0.8, 0.98) : 1) : 0; return <g key={i}>{[0.34, 0.46, 0.58, 0.7].map((k) => { const p = iso(o, s, lerp(A[0], C[0], k), lerp(A[1], C[1], k), lerp(A[2], C[2], k)); return <ellipse key={k} cx={p[0]} cy={p[1]} rx={13} ry={7.5} fill={mix('#cfc3f2', '#7a4bff', on)} />; })}</g>; })}
{[4, 3, 2, 1, 0].map((i) => { const A = P(i), on = (i0 > i ? 1 : i0 === i ? seg(f, 0.0, 0.1) : 0) * (last ? 1 - seg(f, 0.8, 0.98) : 1), z = A[2] - dip(i), sh0 = iso(o, s, A[0], A[1], -30); return <g key={i}><Sh x={sh0[0]} y={sh0[1] + 20} rx={120} ry={62} o={0.2} c="#3b1f99" /><Bx o={o} s={s} x={A[0] - 54} y={A[1] - 54} z={-30} w={108} d={108} h={z + 62} f={mix('#ffffff', '#8b5cff', on)} l={mix('#e0d6fb', '#6a3be6', on)} r={mix('#c6b8f0', '#4d23bd', on)} /><g transform={mt(o, s, A[0] - 54, A[1] - 54, z + 32.5)}><B x={12} y={12} w={84} h={84} r={18} stroke={mix('#d9cef8', '#c9b2ff', on)} strokeWidth={4} /><path d="M34 56l14 15l28 -32" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 - 70 * (i0 > i || (i === i0 && last && f < 0.8) ? on : 0)} /></g></g>; })}
<g opacity={al}><ellipse cx={g[0]} cy={g[1] - 8} rx={34} ry={17} fill="#2c1478" opacity={0.3} /><circle cx={q[0]} cy={q[1]} r={120} fill="url(#gl)" /><circle cx={q[0]} cy={q[1] + 20} r={42} fill="url(#ba)" /><ellipse cx={q[0] - 13} cy={q[1] + 2} rx={12} ry={7} fill="#fff" opacity={0.9} /></g></>;
};

export const U0264CheckoutStepper = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.68) % 1)}</svg>;
