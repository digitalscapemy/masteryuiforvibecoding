import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const SL = [[0, 0, 1000, 60], [0, 90, 620, 190], [650, 90, 350, 190], [0, 310, 313, 130], [343, 310, 313, 130], [687, 310, 313, 130]];
const art = (t: number) => {
const pr = (x: number, y: number) => { const k = y / 440; return [lerp(570, 380, k) + x / 1000 * lerp(900, 1280, k), lerp(600, 980, k)]; }, qd = (x: number, y: number, w: number, h: number) => pts([pr(x, y), pr(x + w, y), pr(x + w, y + h), pr(x, y + h)]), fl = hold(t, 0.1, 0.5, 0.92, 0.98), heat = mod(t) < 0.5 ? 1 : 1 - 0.86 * seg(mod(t), 0.55, 0.88), pour = hold(t, 0.06, 0.12, 0.48, 0.54), tip = hold(t, 0.0, 0.1, 0.5, 0.62), hot = (k: number) => ramp(['#4a4f5c', '#8b2f1a', '#ff6a12', '#ffd35a'], heat * k), P = pr(330, 190);
return <><defs><RG id="bg" x={0.5} y={0.75} r={0.8} c={[mix('#2a2022', '#6b2c12', heat * fl), '#1c171b', '#0d0c10']} /><RG id="gl" c={['rgba(255,170,60,.75)', 'rgba(255,110,20,.25)', 'rgba(255,90,0,0)']} /><LG id="st" x2={1} y2={0} c={['#ff8a1f', '#fff3b0', '#ff8a1f']} /><LG id="cr" x2={1} y2={0} c={['#3a3940', '#76747d', '#2a292f']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />
{Array.from({length: 7}, (_, i) => <B key={i} x={i * 300 - 20} y={0} w={22} h={560} f="#000" opacity={0.25} />)}<B x={0} y={560} w={W} h={520} f="#16131a" opacity={0.7} /><ellipse cx={1000} cy={800} rx={880} ry={330} fill="url(#gl)" opacity={0.25 + 0.55 * fl * heat} />
<polygon points={pts([[500, 560], [1540, 560], [1750, 1010], [290, 1010]])} fill="#3b3a42" /><polygon points={pts([[290, 1010], [1750, 1010], [1750, 1066], [290, 1066]])} fill="#232229" /><polygon points={pts([[500, 560], [1540, 560], [1750, 1010], [290, 1010]])} fill="none" stroke="#5a5864" strokeWidth={5} />
{SL.map((s, i) => { const k = cl(fl * 3.4 - [0.9, 0, 0.5, 1.3, 1.6, 2][i]), [x, y, w, h] = s, c = hot(1); return <g key={i}><polygon points={qd(x, y, w, h)} fill="#17161b" />{k > 0 && <polygon points={i === 1 ? qd(330 - 330 * k, y + 100 - 100 * k, lerp(0, 620, k), 190 * k) : qd(x, y, w * k, h)} fill={c} />}{k > 0 && <polygon points={i === 1 ? qd(330 - 330 * k, y + 100 - 100 * k, lerp(0, 620, k), 30 * k) : qd(x, y, w * k, h * 0.25)} fill={sh(c, 0.3)} opacity={0.6} />}<polygon points={qd(x, y, w, h)} fill="none" stroke="#0b0a0d" strokeWidth={6} /><path d={`M${pr(x, y + h)}L${pr(x + w, y + h)}`} stroke={mix('#6a6874', '#ffb45a', fl * heat)} strokeWidth={4} /></g>; })}
{pour > 0.01 && <><path d={`M${P[0] - 16 * pour} ${330 + 0}C${P[0] - 12 * pour} 460 ${P[0] - 11 * pour} 600 ${P[0] - 13 * pour} ${P[1]}H${P[0] + 13 * pour}C${P[0] + 11 * pour} 600 ${P[0] + 12 * pour} 460 ${P[0] + 16 * pour} 330Z`} fill="url(#st)" /><ellipse cx={P[0]} cy={P[1]} rx={74 * pour} ry={22 * pour} fill="#fff0a8" opacity={0.8} /></>}
<g transform={`translate(${P[0] + 210} 250) rotate(${-10 - 34 * tip} -170 60)`}><path d="M-190 -120L-150 130Q-60 170 40 130L80 -120Z" fill="url(#cr)" /><path d="M-190 -120L-222 -96L-180 -66Z" fill="#5a5862" /><ellipse cx={-55} cy={-120} rx={136} ry={30} fill="#2a292f" /><ellipse cx={-60} cy={-117} rx={118} ry={22} fill={hot(1)} /><ellipse cx={-60} cy={-117} rx={118} ry={22} fill="#ffb03a" /><path d="M-170 0H56" stroke="#1d1c22" strokeWidth={16} /><path d="M60 0H620" stroke="#4b4954" strokeWidth={24} strokeLinecap="round" /><B x={500} y={-22} w={200} h={44} r={20} f="#7a3b1c" /></g>
{Array.from({length: 34}, (_, i) => { const e = mod(t * 6 + i * 0.317), a = -Math.PI * (0.12 + 0.76 * mod(i * 0.618)), v = 190 + (i * 53) % 260; return <circle key={i} cx={P[0] + Math.cos(a) * v * e} cy={P[1] + Math.sin(a) * v * e + 330 * e * e} r={(5 - 4 * e) * pour} fill={e < 0.4 ? '#fff2b0' : '#ff9a2e'} />; })}</>;
};

export const U0232FoundryPour = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.4) % 1)}</svg>;
