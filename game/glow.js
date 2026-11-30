// game/glow.js — soft glows, made once and then only copied (step 10).
//
// A radial gradient made every frame, and a canvas shadow (shadowBlur), are the two dearest things a frame
// can draw where there is no graphics card to help: on a slow phone the first of each stalled the game for
// ~0.2 s, and the shadows cost again every frame. So each glow is drawn once into a small canvas (its own
// colour stops) and from then on only stretched where it is wanted (drawImage), at the alpha asked for.

const SIZE = 64;
const cache = new Map();

const rgb = (c) => {
    if (Array.isArray(c)) return c;
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// stops: [[at 0..1, 'rgba(...)'], ...] from the middle out; the same stops give the same canvas
export function glowSprite(stops) {
    const key = JSON.stringify(stops);
    let c = cache.get(key);
    if (c) return c;
    c = document.createElement('canvas');
    c.width = c.height = SIZE;
    const x = c.getContext('2d'), h = SIZE / 2;
    const g = x.createRadialGradient(h, h, 0, h, h, h);
    for (const [at, col] of stops) g.addColorStop(at, col);
    x.fillStyle = g;
    x.fillRect(0, 0, SIZE, SIZE);
    cache.set(key, c);
    return c;
}

// A plain glow of one colour: full at the middle, gone at the rim (core: a white-hot middle first)
export function colourGlow(colour, core = false) {
    const [r, g, b] = rgb(colour);
    return glowSprite(core
        ? [[0, 'rgba(255, 235, 245, 1)'], [0.4, `rgba(${r}, ${g}, ${b}, 0.8)`], [1, `rgba(${r}, ${g}, ${b}, 0)`]]
        : [[0, `rgba(${r}, ${g}, ${b}, 1)`], [1, `rgba(${r}, ${g}, ${b}, 0)`]]);
}

// Every glow the game uses, made up front and drawn once unseen (when a run starts): the first time a glow is
// made or first drawn costs a moment, which mid-fight was a stall (a power-up taken, the boss's first warning)
export function warmAll(ctx, colours) {
    for (const c of colours) colourGlow(c);
    ctx.save();
    ctx.globalAlpha = 0.004;
    for (const s of cache.values()) ctx.drawImage(s, 0, 0, 8, 8);
    ctx.restore();
}

// Draws a glow sprite r px around (x, y), at alpha a, adding light ('lighter') unless told otherwise
export function drawGlow(ctx, sprite, x, y, r, a = 1, mode = 'lighter') {
    if (r <= 0 || a <= 0) return;
    const ga = ctx.globalAlpha, op = ctx.globalCompositeOperation;
    ctx.globalAlpha = ga * a;
    ctx.globalCompositeOperation = mode;
    ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = ga;
    ctx.globalCompositeOperation = op;
}
