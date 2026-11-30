// game/board.js — RAM RUSH and the leaderboard (decided 2026-11-30; the server is codex-backend's
// src/routes/ramrush.js).
//
// A run asks the server for a ticket as it starts, and sends its score against it once, at GAME OVER. Only
// a verified account is ranked: a guest, an account with no verified email, no network, a server asleep
// all play exactly the same, the run is only not sent. Nothing here may ever stop or slow the game: every
// call is in the background, has a time limit, and never throws.
//
// result: what the GAME OVER screen says about it — { state } with state one of
//   'sending' · 'ranked' (+ best, me: { rank, score, distance }) · 'guest' · 'unverified' · 'offline' · 'refused'

import { CONFIG } from '../js/config.js';

const TIMEOUT_MS = 10000;   // Render's free server can take a while to wake: past this, it is 'offline'

const session = () => { try { return localStorage.getItem('codex_token') || ''; } catch { return ''; } };

async function call(method, path, { body, token } = {}) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
        const r = await fetch(CONFIG.API_URL + path, {
            method, signal: ctl.signal,
            headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
            body: body ? JSON.stringify(body) : undefined
        });
        let json = null;
        try { json = await r.json(); } catch { /* not JSON */ }
        return { status: r.status, body: json };
    } catch { return { status: 0, body: null }; } finally { clearTimeout(t); }
}

// What a failed answer means for the player
const why = (status) => (status === 401 ? 'guest' : status === 403 ? 'unverified' : status === 422 ? 'refused' : 'offline');

export function createBoard() {
    const b = { result: null };
    let ticket = null, run = 0;   // run: which run a late answer belongs to (a new run makes it stale)

    b.signedIn = () => !!session();

    // The board of a level, for the menu; it also wakes a sleeping server before the first run
    b.load = (level) => call('GET', `/ramrush/board?level=${encodeURIComponent(level)}`, { token: session() });

    b.start = (level) => {
        run++;
        b.result = null;
        const token = session();
        ticket = !token ? Promise.resolve({ state: 'guest' })
            : call('POST', '/ramrush/run', { body: { level }, token })
                .then(r => (r.status === 200 && r.body && r.body.runId ? { runId: r.body.runId, token } : { state: why(r.status) }));
    };

    // At GAME OVER: { score, distance, kills }. The answer lands in b.result whenever it comes
    b.finish = async (score) => {
        const mine = run, t = ticket;
        ticket = null;
        if (!t) return;
        b.result = { state: 'sending' };
        const k = await t;
        let result = k;
        if (k.runId) {
            const r = await call('POST', '/ramrush/score', { body: { runId: k.runId, ...score }, token: k.token });
            result = r.status === 200 && r.body ? { state: 'ranked', best: !!r.body.best, me: r.body.me } : { state: why(r.status) };
        }
        if (mine === run) b.result = result;
    };

    return b;
}
