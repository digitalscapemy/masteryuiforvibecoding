import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;
const iso = (o: number[], s: number, x: number, y: number, z = 0): [number, number] => [o[0] + (x - y) * 0.866 * s, o[1] + (x + y) * 0.5 * s - z * s];
const mt = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} ${-0.866 * s} ${0.5 * s} ${p[0]} ${p[1]})`; };
const ml = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} 0 ${s} ${p[0]} ${p[1]})`; };
const mr = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${-0.5 * s} 0 ${s} ${p[0]} ${p[1]})`; };
const Bx = ({o, s = 1, x, y, z = 0, w, d, h, f, l, r, ...p}: any) => { const q = (a: number, b: number, c: number) => iso(o, s, a, b, c); return <g {...p}><polygon points={pts([q(x, y + d, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x, y + d, z)])} fill={l ?? sh(f, -0.16)} /><polygon points={pts([q(x + w, y + d, z + h), q(x + w, y, z + h), q(x + w, y, z), q(x + w, y + d, z)])} fill={r ?? sh(f, -0.34)} /><polygon points={pts([q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)])} fill={f} /></g>; };

const art = (t: number) => {
const o = [1260, 650], s = 1.12, door = hold(t, 0.1, 0.2, 0.8, 0.92);
const aw = (i: number, k: number) => 6 * wave(t, 2, i / 8 + k);
const par = [0, 1, 2].map((i) => mod(t + i / 3));
const q = (x: number, y: number, z = 0) => iso(o, s, x, y, z);
return <><defs><LG id="bg" c={['#c9efe2', '#9fdcca']} /><LG id="sc" c={['#ff8f7a', '#ff6b62']} x2={1} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={1260} cy={500} r={500} fill="#dff7ee" opacity={0.7} /><Sh x={1260} y={800} rx={600} ry={280} o={0.3} c="#0f5b4a" />
<Bx o={o} s={s} x={-250} y={-160} z={-20} w={470} d={380} h={22} f="#eef3f6" r="#aebcc6" l="#cad5dc" />
<g transform={mt(o, s, -250, -160, 2)}>{Array.from({length: 4}, (_, r) => Array.from({length: 13}, (_, c) => <B key={r + '-' + c} x={22 + c * 33} y={196 + r * 30} w={28} h={24} r={5} f={mix('#aebfca', '#ff8f7a', pulse(t, (r * 13 + c * 7) % 52 / 52, 0.02))} />))}<B x={170} y={322} w={130} h={50} r={8} f="#cfdae1" /></g>
<g><polygon points={pts([q(-250, -160, 2), q(220, -160, 2), q(220, -190, 330), q(-250, -190, 330)])} fill="#dfe7ec" /><polygon points={pts([q(-236, -160, 14), q(206, -160, 14), q(206, -188, 316), q(-236, -188, 316)])} fill="url(#sc)" />
<g transform={ml(o, s, -236, -176, 300)}><B x={24} y={18} w={120} h={14} r={7} f="#fff" /><B x={24} y={44} w={80} h={10} r={5} f="#ffffff99" />{[0, 1, 2].map((i) => <B key={i} x={290 + i * 44} y={18} w={34} h={10} r={5} f="#ffffffcc" />)}{[0, 1].map((i) => <B key={i} x={24} y={80 + i * 56} w={70} h={44} r={8} f="#ffffff44" />)}</g></g>
<Bx o={o} s={s} x={-90} y={-120} z={2} w={190} d={150} h={150} f="#fff4e6" l="#ffe2c6" r="#f2c8a5" />
<Bx o={o} s={s} x={-98} y={-128} z={152} w={206} d={166} h={12} f="#ff6b62" />
<g transform={ml(o, s, -90, 30, 152)}><B x={18} y={62} w={66} h={60} r={6} f="#8fd8ef" /><path d="M22 110L60 66M40 118L80 72" stroke="#fff" strokeWidth={5} opacity={0.7} /><B x={34} y={94} w={14} h={28} f="#ff8f7a" /><circle cx={64} cy={110} r={11} fill="#ffc857" /><B x={110} y={52} w={54} h={98} r={4} f="#4b2b33" /><B x={110} y={52} w={54 * (1 - 0.8 * door)} h={98} r={4} f="#1f9c84" /><circle cx={110 + 54 * (1 - 0.8 * door) - 8} cy={104} r={3.5} fill="#fff" /></g>
<g transform={mr(o, s, 100, 30, 152)}><B x={24} y={54} w={100} h={56} r={6} f="#7cc7df" /><path d="M30 100L70 58M60 106L112 58" stroke="#fff" strokeWidth={5} opacity={0.6} /></g>
{Array.from({length: 8}, (_, i) => { const x0 = -96 + i * 25, x1 = x0 + 25; return <g key={i}><polygon points={pts([q(x0, 30, 136), q(x1, 30, 136), q(x1, 82, 98 + aw(i + 1, 0) * 0.3), q(x0, 82, 98 + aw(i, 0) * 0.3)])} fill={i % 2 ? '#fff' : '#ff6b62'} /><path d={`M${q(x0, 82, 98 + aw(i, 0) * 0.3)}L${q(x1, 82, 98 + aw(i + 1, 0) * 0.3)}L${q((x0 + x1) / 2, 82, 80)}Z`} fill={i % 2 ? '#f1e2dc' : '#e2564f'} /></g>; })}
{par.map((p, i) => { const y = lerp(40, 200, cl(p / 0.55)), x = 32, z = 4, k = p < 0.06 ? p / 0.06 : p > 0.9 ? (1 - p) / 0.1 : 1, xx = p > 0.55 ? lerp(32, 170, es((p - 0.55) / 0.3)) : x; return k > 0.05 && <g key={i}><Bx o={o} s={s} x={xx - 18 * k} y={y - 18 * k} z={z} w={36 * k} d={36 * k} h={30 * k} f="#e9b87c" /><g transform={mt(o, s, xx - 4 * k, y - 18 * k, z + 30 * k + 0.5)}><B x={0} y={0} w={8 * k} h={36 * k} f="#fff3da" /></g></g>; })}
<Bx o={o} s={s} x={-200} y={60} z={2} w={30} d={30} h={26} f="#c9744f" />{[0, 1, 2, 3, 4].map((i) => { const p = q(-185, 75, 30); return <ellipse key={i} cx={p[0]} cy={p[1] - 34} rx={13} ry={36} fill={i % 2 ? '#2fa184' : '#1f8a70'} transform={`rotate(${(i - 2) * 26 + 3 * wave(t, 1, i / 5)} ${p[0]} ${p[1]})`} />; })}</>;
};

export const U0210LaptopBoutique = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
