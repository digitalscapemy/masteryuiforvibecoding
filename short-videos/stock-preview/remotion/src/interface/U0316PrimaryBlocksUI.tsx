import {H, mulberry32, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const r0 = mulberry32(15), TL = Array.from({length: 8 * 5}, (_, i) => ({x: i % 8, y: Math.floor(i / 8), k: Math.floor(r0() * 6), c: Math.floor(r0() * 4), r: Math.floor(r0() * 4), d: r0()}));
const art = (t: number) => {
const P = ['#d8362a', '#1f4fb0', '#f3bd2a', '#1a1a1a'], BG = ['#f4ecdb', '#e9dcc0', '#f4ecdb', '#dcd3bd'], S = 240;
return <><B x={0} y={0} w={W} h={H} f="#f4ecdb" /><g transform="translate(0 -60)">{TL.map((q, i) => { const ph = mod(t * 2 - (q.x + q.y) * 0.045 - 0.1), n = Math.floor(t * 2 - (q.x + q.y) * 0.045 - 0.1 + 2), rot = (q.r + (n + es(ph / 0.3)) * 2) * 90, c = P[q.c], c2 = P[(q.c + 1 + (i % 2)) % 4], b = BG[(q.x + q.y * 3) % 4], m = 1 - 0.09 * Math.sin(Math.PI * cl(ph / 0.3)); return <g key={i} transform={`translate(${q.x * S + S / 2} ${q.y * S + S / 2})`}><B x={-S / 2} y={-S / 2} w={S + 0.5} h={S + 0.5} f={b} /><g transform={`rotate(${rot}) scale(${m})`}>{q.k === 0 && <path d={`M${-S / 2} ${-S / 2}H${S / 2}A${S} ${S} 0 0 1 ${-S / 2} ${S / 2}Z`} fill={c} />}{q.k === 1 && <><circle r={S / 2} fill={c} /><path d={`M${-S / 2} 0A${S / 2} ${S / 2} 0 0 1 ${S / 2} 0Z`} fill={c2} /></>}{q.k === 2 && <><B x={-S / 2} y={-S / 2} w={S / 2} h={S} f={c} /><circle cx={S / 4} cy={0} r={S / 4} fill={c2} /></>}{q.k === 3 && <><path d={`M${-S / 2} ${S / 2}L${S / 2} ${-S / 2}V${S / 2}Z`} fill={c} /><circle cx={-S / 5} cy={-S / 5} r={S / 7} fill={c2} /></>}{q.k === 4 && [0, 1, 2].map((j) => <B key={j} x={-S / 2 + 18} y={-S / 2 + 26 + j * 74} w={S - 36} h={40} r={20} f={j === 1 ? c2 : c} />)}{q.k === 5 && <><path d={`M${-S / 2} ${-S / 2}A${S / 2} ${S / 2} 0 0 1 ${-S / 2} ${S / 2}Z`} fill={c} /><path d={`M0 ${-S / 2}A${S / 2} ${S / 2} 0 0 1 0 ${S / 2}Z`} fill={c2} /></>}</g></g>; })}</g></>;
};

export const U0316PrimaryBlocksUI = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
