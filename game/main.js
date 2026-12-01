// game/main.js — RAM RUSH, the hidden mini game.
//
// Nothing here is loaded with the site: the terminal's `ramrush` (js/modules/terminal.js) imports this file
// the moment the game is opened, and the game fetches its own art then. Everything it adds to the page lives
// under one element (#rr-overlay) and one <style> (#rr-style), both prefixed `rr-`, and both are removed on
// close together with every listener and the animation loop, so a closed game leaves nothing behind.
//
// Step 2 of the plan: the window, the loop and the moving city. Step 3: the hero runs on the road with his
// drone (hero.js). Step 3b: the game runs inside the terminal's own window (the output, the chips and the
// prompt step aside, the title bar says `ramrush`). Plan §8c.6: a phone plays it held sideways only, the
// window then the whole screen (held upright, it is asked to turn and the game waits). Step 4: the controls
// (input.js) and the moves (hero.js), P pauses, and a short reminder of the keys (or of the swipes, on a
// phone) shows at the start. Step 5: the RAM throw (ram.js), by
// key, click or tap. Plan §4b: the power-ups (powerups.js, numbers in config.js), XMP first. Step 6: the
// enemies (enemies.js, the Orange Bot first), the hero's life, and a plain game over that starts a new run.

import { createHero } from './hero.js';
import { createRams } from './ram.js';
import { createPowerups } from './powerups.js';
import { createEnemies } from './enemies.js';
import { createObstacles } from './obstacles.js';
import { createPlatforms } from './platforms.js';
import { createCoins } from './coins.js';
import { createProgression, saveRecords, readRecords } from './progression.js';
import { COIN_SOUND, PACKED, PX_PER_M, POWERUPS, PARRY, PAUSE_BUTTON, SOUND_BUTTON, XP_BAR, HUD_SCALE, LEVELS, setLevel, levelId, difficulty } from './config.js';
import { createInput } from './input.js';
import { createHud } from './hud.js';
import { createAudio } from './audio.js';
import { warmAll } from './glow.js';
import { createBoard } from './board.js';

const ASSETS = new URL('./assets/', import.meta.url);
const W = 960, H = 540;                       // the game's own coordinates; the canvas is scaled to fit
// the road's speed (px per second at parallax 1) comes from config DIFFICULTY: it rises with the distance
// Back to front: file, parallax factor, drawn height, y of the bottom edge (from parallax-preview.html)
const LAYERS = [
    ['sky', 0.03, 440, 440],
    ['far', 0.15, 190, 415],
    ['mid', 0.40, 250, 432],
    ['rail', 0.85, 56, 452],
    ['road', 1.00, 180, 612]
];

// How dark the menu picture goes under each screen (drawMenu)
const MENU_DIM = { levels: 0.72, boards: 0.9 };

// The level cards' emblems (inline SVG, drawn in the level's colour by CSS): a shield, a flame, a skull
const EMBLEMS = {
    medium: '<svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5.2 3.4 9.6 8 11 4.6-1.4 8-5.8 8-11V5l-8-3Zm-1.2 13.6-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z"/></svg>',
    hard: '<svg viewBox="0 0 24 24"><path d="M13.5 1.5c.6 3.3-.8 5.3-2.5 7.2-1.6 1.8-3.5 3.8-3.5 7.1A5.2 5.2 0 0 0 12.7 21c-1.3-.8-2-2.1-2-3.6 0-2.4 2.1-3.7 2.9-6 1.9 1.6 3.4 3.9 3.4 6.5 0 1.2-.4 2.2-1.1 3A7 7 0 0 0 20 14.2c0-5.4-3.7-9.8-6.5-12.7Z"/></svg>',
    insane: '<svg viewBox="0 0 24 24"><path d="M12 2C6.9 2 3.5 5.6 3.5 10.2c0 2.7 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1.2v-2.2h1.8V20h3v-2.2h1.8V20h1.2a1 1 0 0 0 1-1v-3c1.8-1.2 3-3.1 3-5.8C20.5 5.6 17.1 2 12 2ZM8.6 13.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm6.8 0a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM12 14.2l1.2 2.2h-2.4l1.2-2.2Z"/></svg>'
};

const TEXT = {
    el: { title: 'RAM RUSH', close: 'Κλείσιμο παιχνιδιού', loading: 'Φόρτωση…', failed: 'Το παιχνίδι δεν φόρτωσε. Δοκίμασε ξανά.',
        paused: 'ΠΑΥΣΗ', resume: 'P για συνέχεια · M ήχος', resumeTouch: 'Πάτα ▶ για συνέχεια',
        over: 'GAME OVER', again: 'Space / J / πάτα για νέο παιχνίδι', againTouch: 'Πάτα για νέο παιχνίδι', score: 'Σκορ', kills: 'εχθροί',
        board: { sending: 'Leaderboard: αποστολή…', best: (n) => `Leaderboard: #${n} · νέο καλύτερό σου!`, rank: (n, s) => `Leaderboard: #${n} (καλύτερό σου ${s})`,
            guest: 'Συνδέσου για να μπεις στο leaderboard', unverified: 'Επιβεβαίωσε το email σου για να μπεις στο leaderboard',
            offline: 'Leaderboard: δεν στάλθηκε (χωρίς σύνδεση)', refused: 'Leaderboard: αυτό το σκορ δεν μετρήθηκε' },
        rotate: 'Γύρισε το κινητό', rotateSub: 'Το RAM RUSH παίζεται οριζόντια',
        levelUp: 'LEVEL UP!', best: 'Ρεκόρ', newBest: 'ΝΕΟ ΡΕΚΟΡ!', boss: 'MALWARE CORE',
        fx: { speed: 'ταχύτητα', rate: 'ρυθμός', damage: 'ζημιά', shield: (n) => `ασπίδα · ${n} χτύπημα`, drone: (s) => `drone · βολή ανά ${s} s`,
            sprint: (x) => `sprint ${x} · ασυλία σε εμπόδια`, magnet: (x) => `μαγνήτης coins · XP ×${x}` },
        keys: '↑ / W / Space άλμα (×2 διπλό)   ↓ / S slide   ← → κίνηση   J / X / κλικ RAM   E / δεξί κλικ parry   P παύση   M ήχος   Esc έξοδος',
        swipes: ['Πάτα: RAM   Σύρε ↑ άλμα, ξανά: διπλό', 'Σύρε ↓ slide   Σύρε ← → κίνηση'],
        menu: { start: 'Έναρξη', board: 'Leaderboard', exit: 'Έξοδος',
            lb: { loading: 'Φόρτωση…', offline: 'Η λίστα δεν φόρτωσε (χωρίς σύνδεση).', empty: 'Κανείς ακόμα εδώ. Γίνε ο πρώτος!',
                player: 'Παίκτης', score: 'Σκορ', metres: 'Μέτρα', you: (r, s, m) => `Η θέση σου: #${r} · ${s} · ${m} m`,
                none: 'Δεν έχεις σκορ εδώ ακόμα.', guest: 'Συνδέσου για να μπεις στη λίστα.' },
            volume: 'Ένταση', levels: 'ΔΥΣΚΟΛΙΑ', back: '← Πίσω', toMenu: 'Μενού', none: 'κανένα ακόμα',
            hearts: (n) => `${n} ${n > 1 ? 'καρδιές' : 'καρδιά'}`, boss: (m) => `boss ανά ${m} m`,
            flavour: { medium: 'Το κανονικό παιχνίδι.', hard: 'Πιο γρήγορο, πιο σκληροί εχθροί, όλοι επιτίθενται.', insane: 'Μία καρδιά. Καλή τύχη.' } } },
    en: { title: 'RAM RUSH', close: 'Close the game', loading: 'Loading…', failed: 'The game did not load. Try again.',
        paused: 'PAUSED', resume: 'P to resume · M sound', resumeTouch: 'Tap ▶ to resume',
        over: 'GAME OVER', again: 'Space / J / tap for a new run', againTouch: 'Tap for a new run', score: 'Score', kills: 'enemies',
        board: { sending: 'Leaderboard: sending…', best: (n) => `Leaderboard: #${n} · your new best!`, rank: (n, s) => `Leaderboard: #${n} (your best ${s})`,
            guest: 'Sign in to get on the leaderboard', unverified: 'Verify your email to get on the leaderboard',
            offline: 'Leaderboard: not sent (no connection)', refused: 'Leaderboard: this score did not count' },
        rotate: 'Turn your phone sideways', rotateSub: 'RAM RUSH is played in landscape',
        levelUp: 'LEVEL UP!', best: 'Best', newBest: 'NEW RECORD!', boss: 'MALWARE CORE',
        fx: { speed: 'speed', rate: 'rate', damage: 'damage', shield: (n) => `shield · ${n} hit${n > 1 ? 's' : ''}`, drone: (s) => `drone · a shot every ${s} s`,
            sprint: (x) => `sprint ${x} · obstacles can't touch you`, magnet: (x) => `coin magnet · XP ×${x}` },
        keys: '↑ / W / Space jump (×2 double)   ↓ / S slide   ← → move   J / X / click RAM   E / right click parry   P pause   M sound   Esc exit',
        swipes: ['Tap: RAM   Swipe ↑ jump, again: double', 'Swipe ↓ slide   Swipe ← → move'],
        menu: { start: 'Start', board: 'Leaderboard', exit: 'Exit',
            lb: { loading: 'Loading…', offline: 'The board did not load (no connection).', empty: 'Nobody here yet. Be the first!',
                player: 'Player', score: 'Score', metres: 'Metres', you: (r, s, m) => `Your place: #${r} · ${s} · ${m} m`,
                none: 'No score of yours here yet.', guest: 'Sign in to get on the board.' },
            volume: 'Volume', levels: 'DIFFICULTY', back: '← Back', toMenu: 'Menu', none: 'none yet',
            hearts: (n) => `${n} heart${n > 1 ? 's' : ''}`, boss: (m) => `a boss every ${m} m`,
            flavour: { medium: 'The game as it is.', hard: 'Faster, tougher enemies, and they all attack.', insane: 'One heart. Good luck.' } } }
};
const txt = () => TEXT[document.documentElement.lang === 'en' ? 'en' : 'el'];

const CSS = `
/* While the game is open, quick clicks (a throw, a double jump) must never select the page behind it:
   nothing of the page can be selected until the game closes (asked 2026-11-30) */
body.rr-playing { user-select: none !important; -webkit-user-select: none !important; -webkit-touch-callout: none; }
/* The terminal's window becomes the game's: wider on a desktop (but never taller than the screen),
   and its own output, chips, prompt and logo step aside while the game is in it */
#cli-overlay.rr-in-term { width: min(960px, 96vw, calc((100dvh - 150px) * 16 / 9 + 20px)) !important; max-width: none !important;
    height: auto !important; max-height: none !important; padding: 10px !important;
    z-index: 10050 !important; /* above the header (10000), which a window this big can reach on a short screen */ }
#cli-overlay.rr-in-term > .cli-output, #cli-overlay.rr-in-term > .cli-chips, #cli-overlay.rr-in-term > .cli-input-line { display: none !important; }
#cli-overlay.rr-in-term::after { display: none !important; }
#cli-overlay.rr-in-term .cli-bar { margin: -10px -10px 10px; }
.rr-overlay { position: relative; display: flex; flex-direction: column; align-items: center; background: #0d0c1d;
    color: #f1f0f7; font-family: system-ui, sans-serif; touch-action: none; border-radius: 6px; overflow: hidden; }
.rr-canvas { display: block; width: min(100%, calc((100dvh - 150px) * 16 / 9)); height: auto; aspect-ratio: 16 / 9; image-rendering: auto; }
.rr-status { position: absolute; top: 0; left: 0; right: 0; aspect-ratio: 16 / 9; display: flex; align-items: center;
    justify-content: center; font-size: 15px; letter-spacing: 1px; pointer-events: none; }
.rr-overlay:focus { outline: none; }
[hidden].rr-menu, .rr-menu [hidden] { display: none !important; }
/* The menu (plan §9): over the canvas exactly (main.js sets its box and --u = 1% of its width). The painted
   buttons of the picture get real, invisible buttons on top: keys, a screen reader and a finger all work
   (never under 44 px tall: on a phone they grow around the painted button's middle). */
.rr-menu { position: absolute; font-family: system-ui, sans-serif; color: #f1f0f7; }
.rr-main { position: absolute; inset: 0; }
.rr-hit { position: absolute; background: transparent; border: 0; border-radius: calc(var(--u) * 1.2); color: transparent;
    cursor: pointer; padding: 0; font-size: 1px; }
.rr-hit:hover, .rr-hit:focus-visible { outline: none; box-shadow: 0 0 0 3px #22d3ee, 0 0 calc(var(--u) * 2.5) #22d3ee; }
.rr-start { left: 33.2%; top: calc(68.6% - max(6.2%, 22px)); width: 33.6%; height: max(12.4%, 44px); }
.rr-board { left: 29.4%; top: calc(84.1% - max(5.9%, 22px)); width: 20.4%; height: max(11.8%, 44px); }
.rr-exit { left: 51.8%; top: calc(84.1% - max(5.9%, 22px)); width: 18.6%; height: max(11.8%, 44px); }
.rr-vol { position: absolute; right: 2.5%; bottom: 3.5%; display: flex; align-items: center; gap: calc(var(--u) * 0.8);
    background: rgba(13, 12, 29, 0.75); border: 1px solid rgba(34, 211, 238, 0.4); border-radius: 999px;
    padding: calc(var(--u) * 0.6) calc(var(--u) * 1.4); font: 700 max(12px, calc(var(--u) * 1.4)) system-ui, sans-serif; }
.rr-vol input { width: calc(var(--u) * 9); min-width: 80px; accent-color: #22d3ee; }
.rr-levels { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--u) * 1.6); }
.rr-levels h2 { margin: 0; font: 900 max(16px, calc(var(--u) * 3.6))/1 system-ui, sans-serif; letter-spacing: 3px;
    text-shadow: 0 0 calc(var(--u) * 2) #d946ef; }
/* The levels as three cards side by side (asked 2026-11-30: more artwork): an emblem in the level's colour, a
   danger meter, the numbers as chips, the record at the foot; DON'T EVEN TRY IT carries hazard stripes */
.rr-cards { display: flex; gap: calc(var(--u) * 1.8); width: 88%; }
.rr-level { position: relative; flex: 1 1 0; min-width: 0; min-height: 44px; display: flex; flex-direction: column; align-items: center;
    gap: calc(var(--u) * 0.8); padding: calc(var(--u) * 2.2) calc(var(--u) * 1.4) calc(var(--u) * 1.4); overflow: hidden;
    text-align: center; cursor: pointer; color: #f1f0f7; font: inherit;
    background: linear-gradient(180deg, color-mix(in srgb, var(--c) 24%, #0d0c1d) 0%, rgba(13, 12, 29, 0.94) 58%);
    border: 2px solid color-mix(in srgb, var(--c) 65%, transparent); border-radius: calc(var(--u) * 1.4);
    transition: transform 0.15s ease, box-shadow 0.15s ease; }
.rr-level::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: calc(var(--u) * 0.6); background: var(--c); }
.rr-level[data-level="insane"]::before { height: calc(var(--u) * 0.9);
    background: repeating-linear-gradient(-45deg, var(--c) 0 calc(var(--u) * 0.8), #0d0c1d calc(var(--u) * 0.8) calc(var(--u) * 1.6)); }
.rr-emblem { display: grid; place-items: center; width: calc(var(--u) * 7.5); height: calc(var(--u) * 7.5); border-radius: 50%;
    background: radial-gradient(circle, color-mix(in srgb, var(--c) 38%, transparent) 0%, transparent 70%); }
.rr-emblem svg { width: 62%; height: 62%; fill: var(--c); filter: drop-shadow(0 0 calc(var(--u) * 0.8) var(--c)); }
.rr-level b { color: var(--c); font: 900 max(13px, calc(var(--u) * 2.3))/1.05 system-ui, sans-serif; letter-spacing: 1px;
    text-shadow: 0 0 calc(var(--u) * 1.4) color-mix(in srgb, var(--c) 60%, transparent); }
.rr-meter { display: flex; gap: calc(var(--u) * 0.5); }
.rr-meter i { width: calc(var(--u) * 3.2); height: calc(var(--u) * 0.7); border-radius: 999px; background: rgba(241, 240, 247, 0.16); }
.rr-meter i.on { background: var(--c); box-shadow: 0 0 calc(var(--u) * 0.8) var(--c); }
.rr-flav { font: 500 max(11px, calc(var(--u) * 1.35))/1.3 system-ui, sans-serif; opacity: 0.85; min-height: 2.6em; }
.rr-nums { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--u) * 0.5); }
.rr-nums span { padding: calc(var(--u) * 0.3) calc(var(--u) * 0.8); border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
    border-radius: 999px; background: rgba(13, 12, 29, 0.6); font: 700 max(10px, calc(var(--u) * 1.15))/1.2 system-ui, sans-serif; white-space: nowrap; }
.rr-level small { margin-top: auto; padding-top: calc(var(--u) * 0.6); width: 100%; border-top: 1px solid rgba(241, 240, 247, 0.12);
    font: 700 max(11px, calc(var(--u) * 1.25))/1.3 system-ui, sans-serif; opacity: 0.85; }
.rr-level small::before { content: '★ '; color: var(--c); }
/* a small canvas (a phone): no flavour line, the emblem smaller, everything closer */
.rr-small .rr-flav { display: none; }
.rr-small .rr-levels { gap: 6px; }
.rr-small .rr-levels h2 { display: none; }
.rr-small .rr-cards { width: 96%; gap: 6px; }
.rr-small .rr-level { padding: 8px 4px 6px; gap: 4px; }
.rr-small .rr-emblem { width: 34px; height: 34px; }
@media (prefers-reduced-motion: reduce) { .rr-level { transition: none; } }
.rr-level:hover, .rr-level:focus-visible { outline: none; transform: translateY(-3px); border-color: var(--c);
    box-shadow: 0 0 0 1px var(--c), 0 0 calc(var(--u) * 3) color-mix(in srgb, var(--c) 70%, transparent); }
.rr-back, .rr-tomenu { min-height: 44px; padding: 0 calc(var(--u) * 2.4); cursor: pointer; color: #f1f0f7; background: rgba(13, 12, 29, 0.82);
    border: 1px solid rgba(241, 240, 247, 0.4); border-radius: 999px; font: 700 max(13px, calc(var(--u) * 1.6)) system-ui, sans-serif; }
.rr-back:hover, .rr-back:focus-visible, .rr-tomenu:hover, .rr-tomenu:focus-visible { outline: none; box-shadow: 0 0 0 2px #22d3ee; }
.rr-tomenu { position: absolute; left: 50%; bottom: 5%; transform: translateX(-50%); }
/* The leaderboard screen: a tab per level, the top 10, the player's own place under it */
.rr-boards { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--u) * 1.1); }
.rr-boards h2 { margin: 0; font: 900 max(16px, calc(var(--u) * 3.2))/1 system-ui, sans-serif; letter-spacing: 3px; text-shadow: 0 0 calc(var(--u) * 2) #d946ef; }
.rr-tabs { display: flex; gap: calc(var(--u) * 0.8); }
.rr-tab { min-height: 44px; padding: 0 calc(var(--u) * 1.8); cursor: pointer; color: var(--c); background: rgba(13, 12, 29, 0.82);
    border: 2px solid transparent; border-radius: 999px; font: 800 max(12px, calc(var(--u) * 1.5)) system-ui, sans-serif; letter-spacing: 1px; }
.rr-tab[aria-selected="true"] { border-color: var(--c); box-shadow: 0 0 calc(var(--u) * 1.6) var(--c); }
.rr-tab:hover, .rr-tab:focus-visible { outline: none; border-color: var(--c); }
.rr-table { width: 62%; max-height: 52%; overflow-y: auto; overscroll-behavior: contain; margin: 0; padding: calc(var(--u) * 0.6) calc(var(--u) * 1.6); list-style: none;
    background: rgba(13, 12, 29, 0.85); border: 1px solid rgba(34, 211, 238, 0.35); border-radius: calc(var(--u) * 1.2);
    font: 600 max(12px, calc(var(--u) * 1.5))/1.6 system-ui, sans-serif; }
.rr-table li { display: grid; grid-template-columns: 3em 1fr 5em 5.5em; gap: calc(var(--u) * 1); font-variant-numeric: tabular-nums; }
.rr-table li > :nth-child(n+3) { text-align: right; }
.rr-table li > :nth-child(2) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rr-table .rr-head { opacity: 0.6; font-weight: 800; font-size: 0.85em; letter-spacing: 1px; }
.rr-table .rr-me { color: #a3e635; }
.rr-table .rr-empty { display: block; text-align: center; opacity: 0.75; padding: calc(var(--u) * 1.5) 0; }
.rr-you { margin: 0; font: 700 max(12px, calc(var(--u) * 1.5)) system-ui, sans-serif; color: #a3e635; min-height: 1.3em; }
.rr-you.rr-dim { color: rgba(241, 240, 247, 0.7); }
.rr-small .rr-boards { gap: 4px; }
.rr-small .rr-boards h2 { display: none; }
.rr-small .rr-table { width: 84%; max-height: 56%; line-height: 1.32; padding-top: 2px; padding-bottom: 2px; }
/* A phone held sideways (plan §8c.6): the terminal's window is the whole screen, its title bar slim (its ✕
   still a thumb's size), and the world as big as the height allows; the swipes and taps land on the world */
@media (pointer: coarse) and (orientation: landscape) {
    #cli-overlay.rr-in-term { width: 100vw !important; height: 100dvh !important; max-height: none !important; top: 0 !important; left: 0 !important;
        transform: none !important; border-radius: 0 !important; border: none !important;
        padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left) !important; }
    #cli-overlay.rr-in-term .cli-bar { margin: 0; height: 44px; box-sizing: border-box; padding: 0 0 0 12px; border-radius: 0; }
    #cli-overlay.rr-in-term .cli-close { width: 44px; height: 44px; }
    .rr-overlay { flex: 1; min-height: 0; width: 100%; justify-content: center; border-radius: 0; }
    .rr-canvas { width: min(100%, calc((100dvh - 44px - env(safe-area-inset-bottom)) * 16 / 9)); }
}
/* Held upright it is asked to turn (drawn on the canvas): the window in the middle of the screen */
@media (pointer: coarse) and (orientation: portrait) {
    #cli-overlay.rr-in-term { top: 50% !important; transform: translate(-50%, -50%) !important; }
}
`;

let game = null;           // the one running game, or null

// A sheet sent smaller (config PACKED) comes back to the size its frame map is in, once, on a canvas
function unpack(img, k) {
    const c = document.createElement('canvas');
    c.width = Math.round(img.width / k); c.height = Math.round(img.height / k);
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(img, 0, 0, c.width, c.height);
    return c;
}
function loadImage(name) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        // decoded before the first frame: drawn undecoded, the big layers stalled the loop for ~0.5s at the start
        img.onload = () => img.decode().catch(() => {}).then(() => resolve(PACKED[name] ? unpack(img, PACKED[name]) : img));
        img.onerror = () => reject(new Error(`RAM RUSH: ${name} did not load`));
        img.src = new URL(`${name}.webp`, ASSETS).href;
    });
}

// Draws one tileable layer across the width, scrolled by the distance travelled
function drawLayer(ctx, img, factor, h, bottom, distance) {
    const w = img.width * h / img.height;
    const y = bottom - h;
    let x = -((distance * factor) % w);
    for (; x < W; x += w) ctx.drawImage(img, x, y, w, h);
}

export async function open() {
    if (game) return game;
    const cli = document.getElementById('cli-overlay');
    if (!cli) throw new Error('RAM RUSH: no terminal window to run in');
    const opener = document.activeElement;
    // Opened from the page (the r-a-m shortcut) the terminal is not open yet: open it, the game lives in it
    if (!cli.classList.contains('active') && window.toggleCLI) window.toggleCLI();

    const style = document.createElement('style');
    style.id = 'rr-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'rr-overlay';
    overlay.className = 'rr-overlay';
    overlay.setAttribute('role', 'group');
    overlay.setAttribute('aria-label', txt().title);
    overlay.tabIndex = -1;           // it takes the focus, so Space can never "click" the bar's ✕
    const T = txt().menu;
    overlay.innerHTML = `<canvas class="rr-canvas" width="${W}" height="${H}"></canvas>
        <p class="rr-status" aria-live="polite">${txt().loading}</p>
        <div class="rr-menu" hidden>
            <div class="rr-main" role="group" aria-label="${txt().title}">
                <button type="button" class="rr-hit rr-start" data-act="start">${T.start}</button>
                <button type="button" class="rr-hit rr-board" data-act="board">${T.board}</button>
                <button type="button" class="rr-hit rr-exit" data-act="exit">${T.exit}</button>
                <label class="rr-vol"><span aria-hidden="true">🔊</span>
                    <input type="range" min="0" max="100" step="5" aria-label="${T.volume}"></label>
            </div>
            <div class="rr-levels" role="group" aria-labelledby="rr-levels-title" hidden>
                <h2 id="rr-levels-title">${T.levels}</h2>
                <div class="rr-cards">${Object.entries(LEVELS).map(([id, L], n) => `<button type="button" class="rr-level" data-level="${id}" style="--c: ${L.color}">
                    <span class="rr-emblem" aria-hidden="true">${EMBLEMS[id] || ''}</span><b>${L.label}</b>
                    <span class="rr-meter" aria-hidden="true">${[0, 1, 2].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>
                    <span class="rr-flav"></span><span class="rr-nums"></span><small></small></button>`).join('')}</div>
                <button type="button" class="rr-back" data-act="back">${T.back}</button>
            </div>
            <div class="rr-boards" role="group" aria-labelledby="rr-boards-title" hidden>
                <h2 id="rr-boards-title">LEADERBOARD</h2>
                <div class="rr-tabs" role="tablist" aria-label="${T.levels}">
                    ${Object.entries(LEVELS).map(([id, L]) => `<button type="button" class="rr-tab" role="tab" data-tab="${id}" aria-selected="false" aria-controls="rr-table" style="--c: ${L.color}">${L.label}</button>`).join('')}
                </div>
                <ol class="rr-table" id="rr-table" role="tabpanel" aria-live="polite"></ol>
                <p class="rr-you"></p>
                <button type="button" class="rr-back" data-act="back">${T.back}</button>
            </div>
            <button type="button" class="rr-tomenu" data-act="menu" hidden>${T.toMenu}</button>
        </div>`;
    cli.appendChild(overlay);
    cli.classList.add('rr-in-term');
    // js/ui/ui-lock.js sees this class: it locks the page behind and pauses the site's background video
    document.body.classList.add('rr-playing');
    try { getSelection().removeAllRanges(); } catch (e) { /* nothing selected */ }

    // The title bar says what is running, and its ✕ now ends the game (back to the prompt), not the terminal
    const titleEl = cli.querySelector('.cli-bar-title');
    const closeBtn = cli.querySelector('.cli-close');
    const wasTitle = titleEl ? titleEl.innerHTML : '';
    const wasLabel = closeBtn ? closeBtn.getAttribute('aria-label') : null;
    if (titleEl) titleEl.innerHTML = '<i class="ph-bold ph-terminal-window"></i> codex@terminal — ramrush';
    if (closeBtn) closeBtn.setAttribute('aria-label', txt().close);
    const onBarClose = (e) => { e.preventDefault(); e.stopImmediatePropagation(); close(); };
    if (closeBtn) closeBtn.addEventListener('click', onBarClose, true);
    // The terminal closed some other way (the ` key): the game goes with it
    const watch = new MutationObserver(() => { if (!cli.classList.contains('active')) close(); });
    watch.observe(cli, { attributes: true, attributeFilter: ['class'] });

    const canvas = overlay.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const status = overlay.querySelector('.rr-status');
    const menu = overlay.querySelector('.rr-menu'), mainEl = menu.querySelector('.rr-main'), levelsEl = menu.querySelector('.rr-levels'), boardsEl = menu.querySelector('.rr-boards');
    const toMenuBtn = menu.querySelector('.rr-tomenu'), vol = menu.querySelector('input[type=range]');
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1e1b4b');
    sky.addColorStop(1, '#0d0c1d');

    // the sound: made now, while the click, tap or key that opened the game still counts (see audio.js)
    const audio = createAudio();
    // The site's own music (js/main.js: on only if the visitor turned it on) gives way to the game's: only one
    // music at a time. Paused while the game is open; back on as it closes, if it was playing.
    const siteMusic = window.codexMusic;
    const siteWasPlaying = !!(siteMusic && !siteMusic.paused);
    if (siteWasPlaying) siteMusic.pause();
    // mode: 'menu' (the picture and its buttons), 'levels' (the difficulty), 'play' (a run)
    const g = { mode: 'menu', immune: { box: null, hit: () => false }, overlay, style, raf: 0, last: 0, distance: 0, paused: false, userPaused: false, images: null, hero: null, closed: false, audio,
        hintT: 7,                    // the keys reminder (on a phone: the swipes)
        hudScale: 1, compact: false, upright: false, drawn: false,
        board: createBoard() };
    game = g;
    const touchUI = matchMedia('(pointer: coarse)').matches;
    // A phone plays it held sideways only (plan §8c.6): held upright it is asked to turn, and waits
    const portrait = matchMedia('(orientation: portrait)');
    // The HUD's size on a touch screen (plan §8c.6): its text never under HUD_SCALE.minFont px on the screen;
    // on a small canvas the secondary parts hide. Measured when the canvas changes size, not each frame.
    const fit = () => {
        const w = canvas.getBoundingClientRect().width, k = w / W, S = HUD_SCALE;
        g.hudScale = touchUI && k > 0 ? Math.min(S.max, Math.max(1, S.minFont / (S.baseFont * k))) : 1;
        g.compact = touchUI && w > 0 && w < S.compactBelow;
        // the menu lies exactly over the canvas
        Object.assign(menu.style, { left: `${canvas.offsetLeft}px`, top: `${canvas.offsetTop}px`, width: `${canvas.offsetWidth}px`, height: `${canvas.offsetHeight}px` });
        menu.style.setProperty('--u', `${canvas.offsetWidth / 100}px`);
        menu.classList.toggle('rr-small', canvas.offsetWidth < 700);
    };
    const sizes = new ResizeObserver(fit);
    sizes.observe(canvas);
    fit();
    // The parry button on a touch screen, bottom right of the world (it grows with the HUD, from that corner)
    const onParryButton = (cx, cy) => {
        if (!touchUI) return false;
        const r = canvas.getBoundingClientRect(), b = PARRY.button, s = Math.min(g.hudScale, b.maxScale);
        const x = (cx - r.left) * W / r.width, y = (cy - r.top) * H / r.height;
        return Math.hypot(x - (W - (W - b.x) * s), y - (H - (H - b.y) * s)) <= b.hit * s;
    };
    // The pause button (it grows with the HUD, from the top right corner): its reach on the screen is never
    // under minHit CSS px, however small the canvas shows
    const onPauseButton = (cx, cy) => {
        const r = canvas.getBoundingClientRect(), b = PAUSE_BUTTON, scale = r.width / W, s = g.hudScale;
        const half = Math.max(b.size * s, b.minHit / scale) / 2;
        const x = (cx - r.left) / scale, y = (cy - r.top) / scale;
        return Math.abs(x - (W - (W - b.x) * s)) <= half && Math.abs(y - b.y * s) <= half;
    };
    // Held upright the picture of the moment is kept aside, under the request to turn, and put back after
    const shot = document.createElement('canvas');
    shot.width = W; shot.height = H;
    // The picture under GAME OVER, kept so the screen can be drawn again when the leaderboard answers
    const overShot = document.createElement('canvas');
    overShot.width = W; overShot.height = H;
    const boardKey = () => { const r = g.board.result; return r ? `${r.state}:${r.me ? r.me.rank : ''}` : ''; };
    // The sound button, left of it: the same reach, the same growth from the top right corner
    const onSoundButton = (cx, cy) => {
        const r = canvas.getBoundingClientRect(), b = SOUND_BUTTON, scale = r.width / W, s = g.hudScale;
        const half = Math.max(b.size * s, b.minHit / scale) / 2;
        const x = (cx - r.left) / scale, y = (cy - r.top) / scale;
        return Math.abs(x - (W - (W - b.x) * s)) <= half && Math.abs(y - b.y * s) <= half;
    };
    // In the menu the keys are the menu's (arrows move between its buttons, Enter presses, Esc goes back or
    // out) and none reaches the page behind; registered before the game's own keys, which sit it out meanwhile
    const inMenu = () => g.mode !== 'play';
    function onMenuKey(e) {
        if (!inMenu() || g.closed) return;
        e.stopPropagation();
        if (e.type !== 'keydown') return;
        if (e.key === 'Escape') { e.preventDefault(); if (g.mode === 'levels' || g.mode === 'boards') showMenu(); else close(); return; }
        const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!dir || (e.target === vol && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) return;
        e.preventDefault();
        const list = [...menu.querySelectorAll('button')].filter(b => !b.closest('[hidden]'));
        if (!list.length) return;
        const at = list.indexOf(document.activeElement);
        list[(at + dir + list.length) % list.length].focus();
    }
    window.addEventListener('keydown', onMenuKey, true);
    window.addEventListener('keyup', onMenuKey, true);
    const input = createInput(overlay, { isParry: onParryButton, isPause: onPauseButton, isMute: onSoundButton, idle: inMenu });
    let newRun = () => {};
    const hud = createHud(ctx, g, { txt, touchUI, reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches });
    g.hud = hud;

    // The parry: a shield arc before the hero; bright and wide on a perfect one (its touch button is in hud.js)
    function drawParry() {
        if (g.parryFx > 0) {
            const k = g.parryFx / 0.25, b = g.heroLink.box, perfect = g.parryPerfect;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.beginPath();
            ctx.arc(b.x + b.w / 2, b.y + b.h / 2, (perfect ? 78 : 64) + (1 - k) * 12, -1.1, 1.1);
            // its halo: the same arc wide and faint (no shadow: a shadow is dear), then the arc
            ctx.strokeStyle = `rgba(34, 211, 238, ${(perfect ? 0.35 : 0.2) * k})`;
            ctx.lineWidth = perfect ? 22 : 12;
            ctx.stroke();
            ctx.strokeStyle = perfect ? `rgba(240, 253, 255, ${k})` : `rgba(34, 211, 238, ${0.6 * k})`;
            ctx.lineWidth = perfect ? 6 : 3;
            ctx.stroke();
            ctx.restore();
        }
        if (g.flashT > 0) {                            // the perfect parry's flash over the world
            ctx.save();
            ctx.fillStyle = `rgba(240, 253, 255, ${0.35 * g.flashT / 0.12})`;
            ctx.fillRect(0, 0, W, H);
            ctx.restore();
        }
    }

    function frame(t) {
        g.raf = requestAnimationFrame(frame);
        const dt = Math.min((t - (g.last || t)) / 1000, 0.05);   // capped, so a hiccup never jumps the world
        g.last = t;
        const i = input.consume();   // read every frame, so nothing pressed while loading or paused piles up
        if (i.any) audio.unlock();
        if (g.paused || !g.images) return;
        // a phone held upright: the request to turn, and the game waits. Turned back, it waits on the pause
        // screen (a tap on ▶ goes on), so play never starts by surprise; a run not yet begun simply starts.
        const upright = touchUI && portrait.matches;
        if (upright !== g.upright && inMenu()) {
            // the menu too waits for the phone to turn
            g.upright = upright;
            if (upright) { menu.hidden = true; hud.rotate(); } else showScreen(g.mode);
        } else if (upright !== g.upright) {
            g.upright = upright;
            if (upright) { shot.getContext('2d').drawImage(canvas, 0, 0); hud.rotate(); audio.pause(); }
            else {
                ctx.drawImage(shot, 0, 0);
                if (g.drawn && !g.over && !g.userPaused) { g.userPaused = true; hud.pause(); hud.pauseButton(true); hud.soundButton(audio.muted, true); }
                else if (!g.userPaused) audio.resume();
            }
        }
        if (upright || inMenu()) return;
        if (i.mute) {
            audio.toggle();
            audio.play('ui_click');
            if (g.userPaused) hud.soundButton(audio.muted, true);   // the loop waits: drawn over the pause screen now
        }
        if (i.pause) {
            g.userPaused = !g.userPaused;
            // drawn once over the last picture; the loop then waits, and so does the sound
            if (g.userPaused) { hud.pause(); hud.pauseButton(true); hud.soundButton(audio.muted, true); audio.pause(); }
            else { audio.resume(); audio.play('ui_click'); }
        }
        if (g.userPaused) return;
        if (g.over) {
            // the run is over: the picture waits under the GAME OVER; a jump, a throw or a tap starts anew
            // (after a short moment, so the key that was being pressed when he fell does not skip it)
            g.overT += dt;
            const key = boardKey();
            if (key !== g.overKey) { g.overKey = key; ctx.drawImage(overShot, 0, 0); hud.over(); }
            if (g.overT > 0.7 && (i.jump || i.throw)) newRun();
            return;
        }
        // the parry: perfect (the boss's shot never comes) or a miss (it rests a while)
        g.parryCool = Math.max(0, g.parryCool - dt);
        g.parryFx = Math.max(0, g.parryFx - dt);
        g.flashT = Math.max(0, g.flashT - dt);
        if (i.parry && g.parryCool <= 0) {
            g.parryPerfect = g.enemies.parry() === 'perfect';
            g.parryFx = 0.25;
            if (g.parryPerfect) { g.stop = PARRY.hitStop; g.flashT = 0.12; audio.play('parry'); } else g.parryCool = PARRY.cooldown;
        }
        // the hit-stop: for a blink the world holds still (the picture is still drawn)
        const wdt = g.stop > 0 ? 0 : dt;
        g.stop = Math.max(0, g.stop - dt);
        // Overclock CPU: a sprint (POWERUPS.overclock.sprint × the road's speed)
        g.speed = difficulty(g.distance / PX_PER_M).speed * (g.powerups.isOn('overclock') ? POWERUPS.overclock.sprint : 1);
        g.distance += g.speed * wdt;
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        g.drawn = true;
        const jumps = g.hero.jumps, thrown = g.rams.thrown, shots = g.powerups.droneShots || 0, taken = g.powerups.taken;
        g.hero.ceiling = g.obstacles.overhead(g.hero.x);        // under a bar, he stays down
        g.hero.update(wdt, i);
        if (g.hero.jumps > jumps) audio.play('jump');
        if (i.throw) {
            // a click or tap on the world aims there; by key straight ahead
            const hand = g.hero.hand();
            let tx, ty;
            if (i.aim) {
                const r = canvas.getBoundingClientRect();
                if (i.aim.y <= r.bottom && i.aim.y >= r.top) { tx = (i.aim.x - r.left) * W / r.width; ty = (i.aim.y - r.top) * H / r.height; }
            }
            const pu = g.powerups;
            g.rams.throw(hand.x, hand.y, tx, ty, {
                speed: pu.getStat('speedMult'), cooldown: pu.getStat('rofMult'), damage: pu.getStat('damageMult'), hot: pu.isOn('xmp')
            });
        }
        g.powerups.droneStep(wdt, g.hero.drone, g.enemies.targets(), g.rams);
        g.rams.update(wdt, g.enemies.targets());
        g.heroLink.box = g.hero.box();
        g.heroLink.falling = !g.hero.onGround && g.hero.vy > 0;
        g.platforms.update(wdt, g.speed * wdt, g.distance / PX_PER_M, g.obstacles);
        // overclocked, the obstacles cannot touch him: they meet a link that takes no blow
        g.immune.box = g.heroLink.box;
        g.obstacles.update(wdt, g.speed * wdt, g.distance / PX_PER_M, g.powerups.isOn('overclock') ? g.immune : g.heroLink, g.enemies);
        g.enemies.noLasers = g.obstacles.blocksLasers();
        // the coins: PSU Surge pulls them in; one taken rings (softly, a little higher in a streak, never too often)
        const got = g.coins.got;
        g.coins.update(wdt, g.speed * wdt, g.distance / PX_PER_M, g.heroLink, g.platforms, g.obstacles, g.powerups.isOn('psu') ? POWERUPS.psu.magnet : 0);
        g.coinSoundT = Math.max(0, (g.coinSoundT || 0) - wdt);
        if (g.coins.got > got && g.coinSoundT <= 0) {
            const C = COIN_SOUND;
            audio.play('coin', { volume: C.volume, rate: C.rate + Math.min(g.coins.streak, C.steps) * C.step });
            g.coinSoundT = C.gap;
        }
        g.enemies.update(wdt, g.speed * wdt, g.distance / PX_PER_M, g.heroLink, g.rams, g.powerups);
        g.powerups.update(wdt, g.speed * wdt, g.distance / PX_PER_M, g.heroLink.box, g.rams);
        if (g.rams.thrown > thrown) audio.play('ram_throw');
        if ((g.powerups.droneShots || 0) > shots) audio.play('ram_throw', { volume: 0.5 });   // the drone's, softer
        if (g.powerups.taken > taken) audio.play('powerup_xmp');
        for (const [name, factor, h, bottom] of LAYERS) {
            drawLayer(ctx, g.images[name], factor, h, bottom, g.distance);
            if (name === 'mid') g.obstacles.drawCars(ctx);       // the flying cars, far behind the rail
        }
        g.platforms.draw(ctx);
        g.obstacles.draw(ctx);
        g.coins.draw(ctx);
        g.powerups.draw(ctx);
        g.enemies.draw(ctx);
        g.powerups.drawAura(ctx, g.heroLink.box);
        g.hero.draw(ctx);
        g.powerups.drawDrone(ctx, g.hero.drone);
        g.rams.draw(ctx);
        hud.bossBar(g.enemies.boss(), dt);
        hud.floats(wdt, g.speed * wdt);
        drawParry();
        hud.parryButton();
        hud.pauseButton(false);
        hud.soundButton(audio.muted);
        hud.stats(dt, Math.floor(g.distance / PX_PER_M), g.coins.count);
        // XP: the enemies' and the distance's; a level up raises his RAM tier (the throws hit harder)
        if (g.prog.set(g.prog.fromRun(g.enemies.xp + g.coins.xp, g.distance / PX_PER_M))) {
            g.levelT = XP_BAR.banner;
            g.powerups.base.damageMult = g.prog.tier().damage;
            audio.play('level_up');
        }
        g.levelT = Math.max(0, g.levelT - dt);
        hud.life(dt);
        hud.xp(dt);
        hud.powerups(g.powerups, 104);
        if (g.levelT > 0) hud.levelUp();
        if (g.hintT > 0) { g.hintT -= dt; hud.hint(); }
        if (g.hero.hp <= 0) {
            g.over = true; g.overT = 0;
            g.records = saveRecords({ score: g.enemies.score, level: g.prog.level, distance: Math.floor(g.distance / PX_PER_M) });
            // to the leaderboard, in the background (a guest's or an offline run is only not sent)
            g.board.finish({ score: g.enemies.score, distance: Math.floor(g.distance / PX_PER_M), kills: g.enemies.killed });
            overShot.getContext('2d').drawImage(canvas, 0, 0);
            g.overKey = boardKey();
            hud.over();
            audio.music(false);
            audio.play('game_over');
            // and the way back to the menu (Tab to it, or a tap)
            mainEl.hidden = true; levelsEl.hidden = true; boardsEl.hidden = true; toMenuBtn.hidden = false; menu.hidden = false;
        }
    }

    function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); close(); }
    }
    function onVisibility() {
        g.paused = document.visibilityState !== 'visible';
        g.last = 0;   // no jump on return
        // a hidden tab: silence; back: the sound again, unless the game itself is waiting
        if (g.paused) audio.pause(); else if (!g.userPaused && !g.upright) audio.resume();
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);

    g.teardown = () => {
        cancelAnimationFrame(g.raf);
        input.destroy();
        window.removeEventListener('keydown', onMenuKey, true);
        window.removeEventListener('keyup', onMenuKey, true);
        audio.close();
        if (siteWasPlaying && siteMusic.paused) siteMusic.play().catch(() => {});
        sizes.disconnect();
        watch.disconnect();
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('visibilitychange', onVisibility);
        if (closeBtn) { closeBtn.removeEventListener('click', onBarClose, true); if (wasLabel !== null) closeBtn.setAttribute('aria-label', wasLabel); }
        if (titleEl) titleEl.innerHTML = wasTitle;
        overlay.remove();
        style.remove();
        cli.classList.remove('rr-in-term');
        document.body.classList.remove('rr-playing');
        // Back to the prompt if the terminal is still open (no keyboard pop-up on a phone), else to where the visitor was
        const prompt = document.getElementById('cli-input');
        if (cli.classList.contains('active')) { if (prompt && !matchMedia('(max-width: 768px)').matches) prompt.focus(); }
        else if (opener && typeof opener.focus === 'function' && opener.isConnected) opener.focus();
    };

    // The menu's screens (plan §9). The picture is drawn on the canvas; the buttons are the DOM's over it.
    // dim: how far the picture goes under the screen on it. The board's rows sit where the picture's own
    // buttons are painted, so it goes nearly dark there: those words must not read as buttons (2026-12-01).
    function drawMenu(dim) {
        ctx.drawImage(g.menuImage, 0, 0, W, H);
        if (dim) { ctx.fillStyle = `rgba(13, 12, 29, ${dim})`; ctx.fillRect(0, 0, W, H); }
    }
    function showScreen(mode) {
        g.mode = mode;
        menu.hidden = !!g.upright;
        mainEl.hidden = mode !== 'menu'; levelsEl.hidden = mode !== 'levels'; boardsEl.hidden = mode !== 'boards'; toMenuBtn.hidden = true;
        if (g.upright) { hud.rotate(); return; }
        drawMenu(MENU_DIM[mode] || 0);
        if (mode === 'boards') { showBoard(g.boardTab || levelId(), true); return; }
        if (mode === 'levels') {
            // each level: what it is, from its numbers, and the record on it
            const T = txt().menu;
            for (const b of levelsEl.querySelectorAll('.rr-level')) {
                const id = b.dataset.level, L = LEVELS[id], r = readRecords(id);
                b.querySelector('.rr-flav').textContent = T.flavour[id];
                b.querySelector('.rr-nums').replaceChildren(...[T.hearts(L.hearts), T.boss(L.bossEveryM), `XP ×${L.xp}`].map(t => {
                    const chip = document.createElement('span'); chip.textContent = t; return chip;
                }));
                b.querySelector('small').textContent = `${txt().best}: ${r.score || r.distance ? `${r.score} · ${r.distance} m` : T.none}`;
            }
        }
        const first = mode === 'levels' ? levelsEl.querySelector(`[data-level="${levelId()}"]`) : mainEl.querySelector('.rr-start');
        first.focus({ preventScroll: true });
    }
    function showMenu() { audio.music(false); g.userPaused = false; showScreen('menu'); }
    function start(id) {
        setLevel(id);
        menu.hidden = true; toMenuBtn.hidden = true;
        g.mode = 'play';
        newRun();
        g.hintT = 7; g.drawn = false; g.last = 0;
        overlay.focus({ preventScroll: true });
        audio.play('ui_click');
    }
    menu.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.level) { start(b.dataset.level); return; }
        const act = b.dataset.act;
        audio.play('ui_click');
        if (act === 'start') showScreen('levels');
        else if (act === 'back' || act === 'menu') showMenu();
        else if (act === 'exit') close();
        else if (act === 'board') { g.boardSeen = new Map(); showScreen('boards'); }
        else if (b.dataset.tab) showBoard(b.dataset.tab);
    });

    // The leaderboard of a level (game/board.js): the top 10, the player's place; each level read once per
    // visit to this screen. Names go in as text, never as HTML: they are typed by the players.
    let boardAsked = 0;
    async function showBoard(id, focusTab) {
        g.boardTab = id;
        const T = txt().menu.lb, table = boardsEl.querySelector('.rr-table'), you = boardsEl.querySelector('.rr-you');
        for (const t of boardsEl.querySelectorAll('.rr-tab')) t.setAttribute('aria-selected', String(t.dataset.tab === id));
        if (focusTab) boardsEl.querySelector(`[data-tab="${id}"]`).focus({ preventScroll: true });
        const row = (cells, cls) => {
            const li = document.createElement('li');
            if (cls) li.className = cls;
            for (const c of cells) { const sp = document.createElement('span'); sp.textContent = c; li.appendChild(sp); }
            return li;
        };
        const say = (text) => { const li = document.createElement('li'); li.className = 'rr-empty'; li.textContent = text; table.replaceChildren(li); };
        const mine = ++boardAsked;
        let r = g.boardSeen && g.boardSeen.get(id);
        if (!r) {
            say(T.loading); you.textContent = '';
            r = await g.board.load(id);
            if (mine !== boardAsked || g.closed) return;   // another tab was asked for meanwhile
            if (r.status === 200 && r.body && Array.isArray(r.body.rows) && g.boardSeen) g.boardSeen.set(id, r);
        }
        if (r.status !== 200 || !r.body || !Array.isArray(r.body.rows)) { say(T.offline); you.textContent = ''; return; }
        const { rows, me } = r.body;
        if (!rows.length) say(T.empty);
        else table.replaceChildren(row(['#', T.player, T.score, T.metres], 'rr-head'),
            ...rows.map(x => row([`${x.rank}`, `${x.username}`, `${x.score}`, `${x.distance} m`], me && me.rank === x.rank ? 'rr-me' : '')));
        you.classList.toggle('rr-dim', !me);
        you.textContent = me ? T.you(me.rank, me.score, me.distance) : g.board.signedIn() ? T.none : T.guest;
    }
    vol.value = Math.round(audio.volume * 100);
    vol.addEventListener('input', () => audio.setVolume(vol.value / 100));
    vol.addEventListener('change', () => audio.play('ui_click'));

    overlay.focus({ preventScroll: true });
    g.raf = requestAnimationFrame(frame);
    try {
        const json = (name) => fetch(new URL(`${name}.json`, ASSETS)).then(r => { if (!r.ok) throw new Error(`RAM RUSH: ${name}.json`); return r.json(); });
        const [imgs, sheet, frames, enemySheet, enemyFrames, obstacleSheet, obstacleFrames, menuImage] = await Promise.all([
            Promise.all(LAYERS.map(([name]) => loadImage(name))),
            loadImage('sprites'), json('sprites'),
            loadImage('enemies'), json('enemies'),
            loadImage('obstacles'), json('obstacles'),
            loadImage('menu')
        ]);
        if (g.closed) return g;
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        // a run: everything that starts over on GAME OVER
        newRun = () => {
            g.hero = createHero(sheet, frames, { reducedMotion });
            g.rams = createRams();
            g.powerups = createPowerups({ reducedMotion });
            g.enemies = createEnemies(enemySheet, enemyFrames, { reducedMotion, onXp: (x, y, n) => hud.floatXp(x, y, n), sound: (n) => audio.play(n) });
            hud.clearFloats();
            g.enemies.natural = !g.quiet;
            g.enemies.prewarm(ctx);
            // every glow made and drawn once now, unseen (the next frame paints over it), not mid-fight
            hud.prewarm();
            warmAll(ctx, [...Object.values(POWERUPS).map(d => d.color), [190, 242, 100], '#ff2d2d', [217, 70, 239]]);
            g.obstacles = createObstacles(obstacleSheet, obstacleFrames, { reducedMotion });
            g.obstacles.natural = !g.quiet;
            g.platforms = createPlatforms(obstacleSheet, obstacleFrames, { reducedMotion });
            g.platforms.natural = !g.quiet;
            g.hero.floors = g.platforms;
            g.coins = createCoins({ reducedMotion });
            g.coins.natural = !g.quiet;
            // a blow goes to the shield first (Liquid Cooling), then to his life
            g.heroLink = { box: g.hero.box(), hit: (d) => {
                if (g.hero.invuln > 0 || g.hero.hp <= 0) return false;
                const safe = g.powerups.absorb();
                if (safe) { g.hero.invuln = safe; audio.play('ram_ricochet'); return true; }   // it glances off the shield
                const hurt = g.hero.hit(d);
                if (hurt) audio.play('hero_hurt');
                return hurt;
            },
            // an Orange Bot crushed underfoot: he bounces up, his double jump back
            falling: false,
            bounce: (v) => { const h = g.hero; h.vy = -v; h.onGround = false; h.jumps = 1; h.fastFall = false; audio.play('jump'); } };
            g.distance = 0; g.over = false; g.overT = 0;
            g.parryCool = 0; g.parryFx = 0; g.parryPerfect = false; g.stop = 0; g.flashT = 0;
            g.prog = createProgression(); g.xpShown = 0; g.levelT = 0;
            g.board.start(levelId());
            audio.music(true);
        };
        g.images = Object.fromEntries(LAYERS.map(([name], i) => [name, imgs[i]]));
        g.menuImage = menuImage;
        g.board.load(levelId());   // wakes the server (Render's free tier sleeps) before the first ticket
        status.textContent = '';
        fit();
        showMenu();
    } catch (e) {
        if (!g.closed) status.textContent = txt().failed;
    }
    return g;
}

export function close() {
    if (!game) return;
    game.closed = true;
    game.teardown();
    game = null;
}

export const isOpen = () => !!game;

// A read-only look at the running game, for the tests (tests/ramrush.test.js)
export const state = () => {
    if (!game || !game.hero) return null;
    const h = game.hero;
    return {
        mode: game.mode, difficulty: levelId(), maxHp: h.maxHp,
        hero: { x: h.x, y: h.y, vy: h.vy, bob: h.bob, frame: h.frame, art: h.art, lift: h.lift, onGround: h.onGround, jumps: h.jumps, box: h.box() },
        drone: { x: h.drone.x, y: h.drone.y },
        rams: game.rams.active(), bolts: game.rams.bolts(), droneShots: game.powerups.droneShots || 0, thrown: game.rams.thrown, cooldown: game.rams.cooldown,
        powerups: [...game.powerups.active.values()].map(a => ({ ...a })), pickups: game.powerups.pickups(),
        mhz: game.powerups.mhz, taken: game.powerups.taken,
        hearts: game.hud && game.hud.info(),
        hudScale: game.hudScale, compact: game.compact, upright: game.upright,
        hint: game.hintT > 0 && game.hud ? game.hud.hintLines() : null,
        rows: game.hud && game.powerups ? game.hud.rows(game.powerups) : [],
        floats: game.hud ? game.hud.floatInfo() : [], bossBar: game.hud ? game.hud.bossInfo() : null,
        sound: { muted: game.audio.muted, loaded: game.audio.loaded, ctx: game.audio.state ? game.audio.state() : 'none',
            gain: game.audio.gain ? game.audio.gain() : 0, asked: { ...game.audio.asked }, heard: { ...game.audio.heard }, loop: game.audio.loop ? game.audio.loop() : null, music: game.audio.musicOn },
        hp: h.hp, invuln: h.invuln, over: !!game.over, board: game.board.result && { ...game.board.result }, boardLine: game.hud ? game.hud.boardLine() : null,
        coins: game.coins.count, coinXp: game.coins.xp, coinList: game.coins.list(),
        platforms: game.platforms.list(), obstacles: game.obstacles.list(), cars: game.obstacles.cars(), obstacleHits: game.obstacles.hits, ceiling: h.ceiling,
        enemies: game.enemies.list(), spikes: game.enemies.spikes(), killed: game.enemies.killed, strikes: game.enemies.strikes, stomps: game.enemies.stomps, score: game.enemies.score, xp: game.enemies.xp,
        parryCool: game.parryCool, parries: game.enemies.parries,
        speed: game.speed || 0,
        level: game.prog.level, xpTotal: game.prog.total, xpInto: game.prog.into, xpNeed: game.prog.need, tier: game.prog.tier().name,
        records: readRecords(),
        distance: game.distance, paused: game.userPaused
    };
};

// For the tests only: put a pickup on the road (the natural ones come every 400–700 m, ~40 s apart)
export const testSpawnPickup = (id, x, y) => !!(game && game.powerups && game.powerups.spawn(id, x, y));
// … an enemy (the natural ones start at 60 m, ~6 s in) …
// (calm, only walking, unless { attack: true })
export const testSpawnEnemy = (id, x, opts = {}) => !!(game && game.enemies && game.enemies.spawn(id, x, !!opts.attack, !!opts.above));
// … and a quiet road: no enemies of their own, so a test about something else is not disturbed
export const testQuiet = () => { if (game) { game.quiet = true; if (game.enemies) game.enemies.natural = false; if (game.obstacles) game.obstacles.natural = false; if (game.platforms) game.platforms.natural = false; if (game.coins) game.coins.natural = false; } };
// … a row of coins: from x, n of them, h px over the road
export const testCoins = (x, n, h) => (game && game.coins ? game.coins.row(x, n, h) : 0);
// … a platform: x, its height over the road, how many pieces, breakable or not
export const testSpawnPlatform = (x, height, n, breakable) => !!(game && game.platforms && game.platforms.spawn(x, height, n, breakable));
// … an obstacle on the road (the natural ones start at 120 m)
export const testSpawnObstacle = (id, x) => !!(game && game.obstacles && game.obstacles.spawn(id, x));
// … and XP, as if enemies had given it (the level ups come at their own pace otherwise)
export const testXp = (n) => { if (game && game.enemies) game.enemies.xp += n; };
// … and further along the road at once (the difficulty follows the distance)
export const testWarp = (m) => { if (game) game.distance = m * PX_PER_M; };
// … and his life set, as if he had taken a blow or been healed (nothing heals him yet)
export const testHp = (n) => { if (game && game.hero) game.hero.hp = n; };
// … and the sound itself (to see it closed with the game)
export const testAudio = () => (game ? game.audio : null);
// … and what the HUD writes under each power-up (made from config.js)
export const hudEffects = () => (game && game.hud ? { ...game.hud.effects } : null);
