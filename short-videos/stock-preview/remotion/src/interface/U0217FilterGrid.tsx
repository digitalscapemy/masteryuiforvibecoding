import {H, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const art = (t: number) => {
const K = [0, 1, 2, 1, 0, 2, 2, 0, 1, 0, 2, 1], CC = ['#ff6b4a', '#4a63ff', '#12a37f'], on = [1, 1 - hold(t, 0.12, 0.2, 0.55, 0.63), 1 - hold(t, 0.34, 0.42, 0.8, 0.88)];
const vis = (s: number[]) => { let n = 0; return K.map((k) => s[k] ? n++ : -1); }, A = [[1, 1, 1], [1, 0, 1], [1, 0, 0], [1, 1, 0]].map(vis), ph = [0.12, 0.34, 0.55, 0.8], m = mod(t); let a = 3, k = 0; for (let i = 0; i < 4; i++) if (m >= ph[i]) { a = i; } if (m < 0.12) { a = -1; k = 1; } else k = es((m - ph[a]) / 0.11); const F = A[a < 0 ? 0 : a], G = A[a < 0 ? 0 : (a + 1) % 4], P = (n: number) => [(n % 4) * 268, Math.floor(n / 4) * 272];
return <><B x={0} y={0} w={W} h={H} f="#d9f76b" /><circle cx={1800} cy={120} r={300} fill="#c6ec47" /><circle cx={120} cy={1000} r={260} fill="#c6ec47" /><Sf x={130} y={90} w={1660} h={900} r={36} d={50} dy={30} o={0.2} c="#4d6600" /><B x={130} y={90} w={1660} h={900} r={36} f="#fff" /><path d="M510 90V990" stroke="#eef2e2" strokeWidth={3} />
<B x={180} y={150} w={190} h={24} r={12} f="#1c2410" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(180 ${240 + i * 110})`}><circle cx={22} cy={28} r={22} fill={CC[i]} /><B x={60} y={20} w={[100, 74, 90][i]} h={16} r={8} f="#8e9879" /><B x={196} y={4} w={92} h={48} r={24} f={mix('#d5dbc8', CC[i], on[i])} /><circle cx={lerp(220, 264, on[i])} cy={28} r={18} fill="#fff" /></g>)}
<B x={180} y={600} w={140} h={18} r={9} f="#1c2410" /><B x={180} y={650} w={290} h={10} r={5} f="#e1e7d2" /><B x={180 + 40} y={650} w={170 + 30 * wave(t, 1)} h={10} r={5} f="#1c2410" /><circle cx={220} cy={655} r={15} fill="#1c2410" /><circle cx={390 + 30 * wave(t, 1)} cy={655} r={15} fill="#1c2410" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={200 + i * 62} cy={740} r={21} fill={['#ffcf40', '#ff6b4a', '#4a63ff', '#12a37f', '#1c2410'][i]} />)}<B x={180} y={850} w={290} h={80} r={40} f="#1c2410" /><B x={260} y={882} w={130} h={16} r={8} f="#d9f76b" />
{K.map((q, i) => { const f = F[i], g = G[i], s = f < 0 && g < 0 ? 0 : f < 0 ? k : g < 0 ? 1 - k : 1, p = P(f < 0 ? g : f), r = P(g < 0 ? f : g), x = 556 + lerp(p[0], r[0], k), y = 140 + lerp(p[1], r[1], k), c = CC[q]; return s > 0.02 && <g key={i} transform={`translate(${x + 120} ${y + 122}) scale(${s}) translate(-120 -122)`}><B x={0} y={0} w={240} h={244} r={26} f={mix(c, '#ffffff', 0.84)} />{q === 0 && <path d="M78 60L60 84L82 98V158H158V98L180 84L162 60L142 56Q120 76 98 56Z" fill={c} />}{q === 1 && <><path d="M64 78H176L188 160H52Z" fill={c} /><path d="M92 78Q92 42 120 42T148 78" fill="none" stroke={c} strokeWidth={10} /></>}{q === 2 && <><circle cx={120} cy={106} r={46} fill="none" stroke={c} strokeWidth={14} /><B x={102} y={38} w={36} h={26} r={6} f={c} /><B x={102} y={148} w={36} h={26} r={6} f={c} /><path d="M120 84V108L136 116" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /></>}<B x={28} y={188} w={[130, 110, 150][i % 3]} h={12} r={6} f="#1c2410" /><B x={28} y={210} w={70} h={10} r={5} f={c} /></g>; })}</>;
};

export const U0217FilterGrid = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
