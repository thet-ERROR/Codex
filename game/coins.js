// game/coins.js — RAM RUSH's coins (plan §6b item 4, §4b PSU Surge).
//
// They come in shapes along the road: a row at running height, a high row (a jump), an arc over each
// barrier (the jump that clears it collects them), and a row over each platform. None is ever put where an
// obstacle hurts: a coin never lures him into a blow. Touched, a coin counts and gives XP (COINS.xp);
// PSU Surge (powerups.js, POWERUPS.psu) pulls the near ones to him and doubles their XP.
//
// A fixed pool: no object made per frame. Drawn in code: a gold coin turning (its width breathes).

import { COINS as C, POWERUPS, PX_PER_M, difficulty } from './config.js';
import { GROUND } from './hero.js';

const W = 960;
const ENTER = 40;

export function createCoins({ rng = Math.random, reducedMotion = false } = {}) {
    const pool = Array.from({ length: C.pool }, () => ({ on: false, x: 0, y: 0, pulled: false }));
    const k = { nextAtM: C.firstM, count: 0, xp: 0, t: 0, natural: true, streak: 0, streakT: 0, got: 0 };
    const seen = new WeakSet();          // platforms and barriers already given their coins

    const put = (x, y) => {
        const c = pool.find(q => !q.on);
        if (!c) return false;
        c.on = true; c.x = x; c.y = y; c.pulled = false;
        return true;
    };
    // is (x, y) clear of every obstacle's hurting part (with a margin)?
    const clear = (x, y, obstacles) => !obstacles || obstacles.list().every(o => {
        const b = o.hazard, m = C.radius + 12;
        return x < b.x - m || x > b.x + b.w + m || y < b.y - m || y > b.y + b.h + m;
    });
    // a shape: n coins from x along the road, at heights y(i)
    function shape(x, n, y, obstacles) {
        let put0 = 0;
        for (let i = 0; i < n; i++) {
            const cx = x + i * C.spacing, cy = y(i);
            if (clear(cx, cy, obstacles) && put(cx, cy)) put0++;
        }
        return put0;
    }
    k.row = (x, n = C.row, h = C.heights[0], obstacles = null) => shape(x, n, () => GROUND - h, obstacles);

    // dt: s; scroll: px the road moved; distM: metres run; hero: { box }; the platforms and obstacles to
    // place by (and keep clear of); magnet: PSU Surge on (its pull radius), or 0
    k.update = (dt, scroll, distM, hero, platforms, obstacles, magnet = 0) => {
        k.t += dt;
        k.streakT = Math.max(0, k.streakT - dt);
        if (k.streakT <= 0) k.streak = 0;
        if (k.natural) {
            // a row over each platform as it comes in; an arc over each barrier
            if (platforms) for (const p of platforms.list()) {
                if (p.x > W - 10 && !seen.has(p.ref)) {
                    seen.add(p.ref);
                    const n = Math.max(3, Math.min(C.row + 2, Math.floor((p.w - 40) / C.spacing)));
                    shape(p.x + (p.w - (n - 1) * C.spacing) / 2, n, () => p.top - C.over, obstacles);
                }
            }
            if (obstacles) for (const o of obstacles.list()) {
                if (o.id === 'barrier' && o.x > W - 10 && !seen.has(o.ref)) {
                    seen.add(o.ref);
                    const mid = o.x + o.w / 2, n = C.arc;
                    // over it, along the path a jump takes: highest over its middle
                    shape(mid - (n - 1) / 2 * C.spacing, n, (i) => {
                        const u = (i - (n - 1) / 2) / ((n - 1) / 2);
                        return GROUND - C.heights[0] - (C.arcTop - C.heights[0]) * (1 - u * u);
                    }, null);
                }
            }
            // and now and then a row of their own, low or high
            if (distM >= k.nextAtM) {
                const high = rng() < C.highChance;
                const n = C.row - 1 + Math.floor(rng() * 3);
                k.row(W + ENTER, n, high ? C.heights[1] : C.heights[0], obstacles);
                k.nextAtM = distM + (C.gapM[0] + rng() * (C.gapM[1] - C.gapM[0])) * difficulty(distM).gapScale;
            }
        }
        const b = hero && hero.box, cx = b ? b.x + b.w / 2 : 0, cy = b ? b.y + b.h / 2 : 0, r = C.radius;
        for (const c of pool) {
            if (!c.on) continue;
            c.x -= scroll;
            // an obstacle came in where coins still wait off the screen: those go (never a lure into a blow)
            if (c.x > W - 20 && !c.pulled && !clear(c.x, c.y, obstacles)) { c.on = false; continue; }
            // PSU Surge: the near ones fly to him
            if (b && magnet > 0 && Math.hypot(c.x - cx, c.y - cy) < magnet) c.pulled = true;
            if (c.pulled && b) {
                const dx = cx - c.x, dy = cy - c.y, d = Math.hypot(dx, dy) || 1, v = C.pull * dt;
                c.x += d < v ? dx : dx / d * v; c.y += d < v ? dy : dy / d * v;
            }
            if (b && c.x + r > b.x && c.x - r < b.x + b.w && c.y + r > b.y && c.y - r < b.y + b.h) {
                c.on = false;
                k.count++;
                k.xp += C.xp * (magnet > 0 ? POWERUPS.psu.coinXp : 1);
                k.streak++; k.streakT = 0.6; k.got++;
                continue;
            }
            if (c.x < -r * 2) c.on = false;
        }
    };

    // The coin: gold, with an inner ring and a mark; it turns (unless reduced motion)
    k.draw = (ctx) => {
        const r = C.radius;
        for (const c of pool) {
            if (!c.on) continue;
            const turn = reducedMotion ? 1 : Math.max(0.18, Math.abs(Math.cos(k.t * 4 + c.x * 0.02)));
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.scale(turn, 1);
            ctx.fillStyle = '#b45309';
            ctx.beginPath(); ctx.arc(1.5, 1.5, r, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#a16207';
            ctx.fillRect(-r * 0.22, -r * 0.42, r * 0.44, r * 0.84);
            ctx.restore();
        }
    };

    k.list = () => pool.filter(c => c.on).map(c => ({ x: c.x, y: c.y, pulled: c.pulled }));
    return k;
}

export { PX_PER_M };
