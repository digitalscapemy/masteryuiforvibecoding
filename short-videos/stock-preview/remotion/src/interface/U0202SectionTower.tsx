import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;
const iso = (o: number[], s: number, x: number, y: number, z = 0): [number, number] => [o[0] + (x - y) * 0.866 * s, o[1] + (x + y) * 0.5 * s - z * s];
const ml = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} 0 ${s} ${p[0]} ${p[1]})`; };
const mr = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${-0.5 * s} 0 ${s} ${p[0]} ${p[1]})`; };
const Bx = ({o, s = 1, x, y, z = 0, w, d, h, f, l, r, ...p}: any) => { const q = (a: number, b: number, c: number) => iso(o, s, a, b, c); return <g {...p}><polygon points={pts([q(x, y + d, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x, y + d, z)])} fill={l ?? sh(f, -0.16)} /><polygon points={pts([q(x + w, y + d, z + h), q(x + w, y, z + h), q(x + w, y, z), q(x + w, y + d, z)])} fill={r ?? sh(f, -0.34)} /><polygon points={pts([q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)])} fill={f} /></g>; };

const art = (t: number) => {
const o = [1270, 890], s = 1.05, cols = ['#3d6bff', '#f6f8ff', '#ff7d6b', '#f6f8ff', '#ffc857'], lift = 3.99 * (0.5 - 0.5 * Math.cos(TAU * t)), fl = Math.round(lift);
return <><defs><LG id="bg" c={['#dbe8ff', '#b9d0ff']} /><RG id="g" c={['rgba(255,255,255,.85)', 'rgba(255,255,255,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={1270} cy={480} r={620} fill="url(#g)" />
{[[260, 250, 1], [900, 150, 0.7], [1690, 290, 0.9]].map(([x, y, k], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i / 3)} ${y}) scale(${k})`} fill="#fff"><rect x={-110} y={0} width={220} height={46} rx={23} /><circle cx={-30} cy={-4} r={42} /><circle cx={36} cy={4} r={32} /></g>)}
<Sh x={1270} y={930} rx={480} ry={210} o={0.3} c="#1c3a8c" /><Bx o={o} s={s} x={-190} y={-190} z={-26} w={400} d={380} h={26} f="#9bb8f8" />
<Bx o={o} s={s} x={-60} y={-186} z={0} w={70} d={60} h={660} f="#c6d6ff" />
{cols.map((c, i) => { const z = i * 128, on = 1 - cl(Math.abs(lift - i) * 1.3), g = 8 * on; return <g key={i}><Bx o={o} s={s} x={-150} y={-120} z={z + g * 0} w={270} d={270} h={112} f={c} /><g transform={ml(o, s, -150, 150, z + 112)}>
{i === 4 && <><B x={18} y={16} w={120} h={14} r={7} f="#fff" /><B x={18} y={42} w={90} h={10} r={5} f="#ffffffb0" /><B x={18} y={66} w={70} h={26} r={13} f="#22367a" /><circle cx={206} cy={54} r={34} fill="#fff" opacity={0.6 + 0.4 * on} /></>}
{(i === 1 || i === 3) && [0, 1, 2].map((j) => <g key={j}><B x={16 + j * 82} y={18} w={74} h={76} r={8} f={mix('#dfe7fb', ['#3d6bff', '#ff7d6b', '#ffc857'][(j + i) % 3], on)} /><B x={26 + j * 82} y={70} w={50} h={7} r={3} f="#ffffffcc" /></g>)}
{i === 2 && <><circle cx={56} cy={56} r={32} fill="#fff" opacity={0.9} /><Ln x={106} y={30} w={140} n={3} g={22} h={10} f="#ffffffcc" /></>}
{i === 0 && [0, 1, 2, 3].map((j) => <g key={j}><B x={18 + j * 62} y={22} w={46} h={9} r={4} f="#ffffff" /><Ln x={18 + j * 62} y={44} w={44} n={3} g={16} h={6} f="#ffffff90" /></g>)}</g>
<g transform={mr(o, s, 120, 150, z + 112)}>{[0, 1, 2, 3].map((j) => <B key={j} x={18 + j * 62} y={30} w={44} h={50} r={6} f={mix(sh(c, -0.45), '#fff3b8', on * (0.5 + 0.5 * wave(t, 2, j / 4)) + (i === fl ? 0.3 : 0))} />)}</g></g>; })}
<Bx o={o} s={s} x={-150} y={-120} z={640} w={270} d={270} h={12} f="#eef3ff" />
<g transform={mr(o, s, 190, 40, 660)}><B x={0} y={0} w={10} h={662} f="#7f9cf0" /><B x={80} y={0} w={10} h={662} f="#7f9cf0" /></g>
<Bx o={o} s={s} x={150} y={-46} z={lift * 128 + 6} w={80} d={80} h={92} f="#22367a" /><g transform={mr(o, s, 230, 34, lift * 128 + 92)}><B x={8} y={8} w={64} h={76} r={8} f="#ffe9a8" /><Cur x={26} y={20} s={0.62} f="#ff7d6b" k="#22367a" /></g></>;
};

export const U0202SectionTower = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
