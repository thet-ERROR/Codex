// game/config.js — RAM RUSH's numbers that balance the game, in one place. Changing the feel of a
// power-up (or later an enemy) means changing a number here, not code.

// The world scrolls in px; distances the player reads (and the spacing of pickups) are in metres
export const PX_PER_M = 30;
// The sprite sheets travel at this share of their size (step 10: no frame of theirs is drawn bigger, and the
// 960x540 canvas loses any finer detail anyway); main.js scales them back up as they load, so their frame maps
// stay in full-size pixels. Must match tests/tools/pack-web.py.
export const PACKED = { sprites: 0.66, enemies: 0.8 };          // the road moves 300 px/s = 10 m/s

// Power-ups (plan §4b). mults multiply the hero's stats while it is on; picking up the same one again
// only refills its time (no stacking). The colour is its icon's and its glow's; label is the word under
// the pickup. dropChance: from a fallen enemy; road: how often it is the one on the road (a weight).
export const POWERUPS = {
    xmp: {
        name: 'XMP / EXPO', label: 'XMP',
        duration: 10,                 // s
        mults: { speedMult: 1.6, rofMult: 0.6, damageMult: 1.5 },   // throw speed, time between throws, damage
        color: '#22d3ee',
        dropChance: 0.08,             // from an enemy (step 6)
        road: 3,
        mhz: [3200, 6000]             // the HUD meter: from, to (only for show)
    },
    // a shield that takes the next hit for him, then breaks
    cooling: {
        name: 'Liquid Cooling', label: 'COOLING',
        duration: 8,
        mults: {},
        shield: 1,                    // hits it takes
        breakSafe: 0.8,               // s he is safe after it breaks (so the same blow does not land at once)
        color: '#60a5fa',
        dropChance: 0.06,
        road: 2
    },
    // the drone fires by itself at the nearest enemy ahead of it
    drone: {
        name: 'Drone Assist', label: 'DRONE',
        duration: 8,
        mults: {},
        color: '#a3e635',
        dropChance: 0.05,
        road: 2,
        every: 0.8,                   // s between its shots
        range: 620,                   // px: how far from the drone it looks for a target
        speed: 1000,                  // px/s of its bolt
        damage: 1
    },
    // a sprint: the road runs faster, and the obstacles cannot touch him (the enemies still can)
    overclock: {
        name: 'Overclock CPU', label: 'CPU',
        duration: 6,
        mults: {},
        sprint: 1.4,                  // × the road's speed
        color: '#fb923c',
        dropChance: 0.04,
        road: 2
    },
    // a magnet: the coins within `magnet` px fly to him, and their XP is × coinXp
    psu: {
        name: 'PSU Surge', label: 'PSU',
        duration: 10,
        mults: {},
        magnet: 260,
        coinXp: 2,
        color: '#facc15',
        dropChance: 0.04,
        road: 2
    }
};
export const POWERUP_WARN = 3;       // s: the last seconds blink (plan §8c.5)
// Its HUD row (plan §8c.5): picked up, the icon pops (scale → 1) and the name shines for `shine` s
export const POWERUP_ROW = { gap: 50, compactGap: 32, pop: 0.35, popScale: 1.45, shine: 1 };
// The HUD on a touch screen (plan §8c.6): its text (baseFont, in game px) is never under minFont px on the
// screen, so it grows: hudScale = clamp(minFont / (baseFont × canvas-to-screen), 1, max). A desktop keeps 1.
// Under compactBelow CSS px of canvas width the secondary parts hide (the MHz meter, the power-up names and
// what they do: an icon and its time bar remain).
export const HUD_SCALE = { minFont: 14, baseFont: 12, max: 2.2, compactBelow: 700 };
// However many things multiply a stat later (upgrades × power-up), it never goes past these
export const STAT_CAPS = { speedMult: [0.5, 2.2], rofMult: [0.4, 2], damageMult: [0.5, 2.5] };

// Pickups on the road
// Coins (plan §6b item 4): rows at running height (heights[0] px over the road: run through them) or high
// (heights[1]: a jump), an arc over each barrier (up to arcTop at its middle), a row `over` px above each
// platform. spacing px apart; every gapM metres a row of their own (row ± 1 coins). Each gives xp XP; with
// PSU Surge on they fly to him at `pull` px/s.
export const COINS = { radius: 11, spacing: 42, row: 6, arc: 7, heights: [40, 150], arcTop: 175, over: 40,
    highChance: 0.3, firstM: 30, gapM: [18, 34], xp: 1, pool: 40, pull: 900 };
// The coin's ring (asked 2026-11-30: it tired the ear): lower, softer, rising only a little in a streak, and
// never more often than every `gap` s (a magnet or a fast road takes coins quicker than that: some stay silent)
export const COIN_SOUND = { volume: 0.5, rate: 0.85, step: 0.012, steps: 10, gap: 0.12 };
export const PICKUPS = {
    gapM: [400, 700],                 // metres between two, never closer than the first number
    heights: [70, 175],               // px above the road: reached running, or with a jump
    radius: 22
};

// XP and levels (plan §4, step 7), per run. To go from level L to the next: base × L^power XP.
// XP comes from the enemies and parries (their numbers above / below) and perM for each metre run.
export const XP = { base: 100, power: 1.5, perM: 0.1 };
// Each level up raises his RAM one tier: its damage multiplies the throws (under XMP's, and the result
// stays inside STAT_CAPS). The last tier holds for every level after it.
export const RAM_TIERS = [
    { name: 'DDR3', damage: 1 },
    { name: 'DDR4', damage: 1.25 },
    { name: 'DDR5', damage: 1.5 },
    { name: 'DDR5-6400', damage: 1.75 },
    { name: 'DDR5-8000', damage: 2 }
];

// The hero's life (plan §6, §5b)
export const HERO = {
    maxHp: 3,                         // hearts: 1 each; the HUD lays out up to 5
    invuln: 1.2                       // s of safety after a hit; he blinks meanwhile
};

// Enemies (plan §6). Each one's numbers live here; enemies.js only reads them. The hitbox is a share of
// the drawn sprite (smaller, so a touch is a fair one).
export const ENEMIES = {
    orangeBot: {
        hp: 2, speed: 70,             // px/s it walks toward the hero, on top of the road's own scroll
        damage: 1, score: 10, xp: 5,
        scale: 0.8,                   // the frames are ~111px tall: drawn ~89px, about 2/3 of the hero
        hitbox: 0.7,
        frameTime: 0.14,              // s per walk frame
        behaviour: 'walk',
        anims: { walk: 'orangeBot.walk', curl: 'orangeBot.curl', ball: 'orangeBot.ball' },
        attack: 'roll',               // its own attack (plan §5b), in ATTACKS below
        eye: [0.34, 0.61]             // where its eye glows in the warning (share of the curl frame)
    },
    blueRunner: {
        hp: 2, speed: 120,            // a runner: faster than the Orange Bot
        damage: 1, score: 20, xp: 10,
        scale: 0.7,                   // the frames are 170px tall: drawn ~119px, about the hero's height
        hitbox: 0.7, hitboxW: 0.45,   // its arms and legs stretch wide: the box is narrower than tall
        frameTime: 0.1,
        behaviour: 'run',
        anims: { walk: 'blueRunner.run', crouch: 'blueRunner.run', charge: 'blueRunner.charge' },
        attack: 'charge',
        eye: [0.25, 0.25]             // its visor (share of the run frame)
    },
    spyDrone: {
        hp: 1, speed: 90,
        damage: 1, score: 15, xp: 8,
        scale: 0.6,                   // the frames are 155×115: drawn ~93×69
        hitbox: 0.65,
        frameTime: 0.06,              // the propellers: they spin whatever it does
        loop: true,
        behaviour: 'fly',
        fly: 150,                     // px above the road it flies (its bottom): over the hero's head
        anims: { walk: 'spyDrone.fly' },
        attack: 'laser',
        eye: [0.36, 0.55],            // its red eye (share of the frame): where the laser leaves from
        // (asked 2026-11-27) some drop in from the top of the screen instead of the right: aboveAhead px ahead of
        // the hero, falling at `descend` px/s and holding their place on the screen; only once down at their
        // height may they warn (the warning is the same 0.7 s)
        fromAbove: 0.5, aboveAhead: [420, 540], descend: 360
    },
    fireCrawler: {
        hp: 2, speed: 60,             // slow, low, burning
        damage: 1, score: 25, xp: 12,
        scale: 0.7,                   // the frames are 170×115: drawn ~119×80
        hitbox: 0.7,
        frameTime: 0.09,
        behaviour: 'crawl',
        anims: { walk: 'fireCrawler.crawl' },
        attack: 'spikes',
        eye: [0.26, 0.57]
    },
    // The mini-boss (plan §6, §5b): walks in, holds its ground at holdX, and fires its cannons again and
    // again until it is down. Out of the hero's reach: only RAMs settle it.
    mechBoss: {
        hp: 16, speed: 160,           // px/s it walks in, on screen
        damage: 2, score: 200, xp: 100,
        scale: 0.75,                  // the frames are ~223–241px tall: drawn ~170–180px, well over the hero
        hitbox: 0.6, hitboxW: 0.5,
        frameTime: 0.16,
        behaviour: 'boss', boss: true,
        holdX: 760,                   // where it stands and fights (the hero goes no further than 620)
        anims: { walk: 'mechBoss.walk', charge: 'mechBoss.charge', fire: 'mechBoss.fire', stunned: 'mechBoss.stunned' },
        attack: 'beam',
        muzzle: [0.24, 0.22]          // its front cannon's mouth (share of the charge frame): where the beam leaves
    }
};

// The enemies' attacks (plan §5b): PATROL → TELEGRAPH → ATTACK → RECOVER. The warning always lasts long
// enough to react to; after the attack the enemy is open for a while.
export const ATTACKS = {
    // Orange Bot: curls up, then bounces toward the hero as a ball. The armoured ball only takes a RAM
    // while it touches the road; in the air the RAMs glance off it.
    roll: {
        chance: 0.75,                 // how many Orange Bots attack at all (the rest only walk)
        triggerAhead: [430, 620],     // px ahead of the hero where it curls up
        telegraph: 0.5,               // s curled up, the eye blinking
        hops: [2, 3],                 // bounces, at random
        hopT: 0.42,                   // s per bounce
        hopH: 135,                    // px high, the first one; each next is a little lower
        hopDecay: 0.12,
        landBehind: 80,               // px past the hero where the last bounce lands
        minSpeed: 220,                // px/s on screen, however close it already was
        vulnerableBelow: 24,          // px off the road: only then can a RAM hurt it
        recover: 0.6,                 // s it lies curled after the last bounce, open to RAMs
        spin: 9,                      // rad/s while rolling
        damage: 1,
        // (asked 2026-11-27, more to do with it) a RAM on the ball while it rolls low sends it back the other
        // way, a bowling ball: it takes out every enemy it meets (the boss takes bossDamage and stops it) and
        // never hurts the hero. And falling onto the bot from above while it is curled or a ball crushes it:
        // his feet within `band` px of its top; he bounces up (bounce px/s) with his double jump back.
        bowl: { speed: 760, bossDamage: 3 },
        stomp: { band: 30, bounce: 760 }
    },
    // Blue Runner: stops and crouches, its visor turns red and speed lines gather, then it charges at
    // three times its speed. Jump over it, or a RAM stops the charge (and it staggers, open).
    charge: {
        chance: 0.8,
        triggerAhead: [420, 600],
        telegraph: 0.6,               // s crouched, the visor red
        speed: 3,                     // × its run speed, on top of the road (on screen ~660 px/s)
        pastHero: 220,                // px past the hero where the charge runs out
        maxT: 1.4,                    // s at most, wherever the hero is
        recover: 0.7,                 // s it stands panting after, open to RAMs
        knock: 40,                    // px a RAM that stops the charge throws it back
        damage: 1
    },
    // Spy Drone: stops in the air, its eye charges (a red dot that grows, a thin aiming line on the hero),
    // the aim locks a moment before it fires a straight laser. Slide under it, jump, step aside, or RAM it
    // first.
    laser: {
        chance: 0.85,
        triggerAhead: [380, 560],
        telegraph: 0.7,               // s the eye charges
        lock: 0.25,                   // s before firing the aim stops following the hero: the time to dodge
        aimAt: 0.2,                   // where on the hero it aims, from the top: his head, so a slide passes under
        fire: 0.35,                   // s the beam lasts
        width: 14,                    // px, the beam (what hurts)
        length: 1200,
        recover: 0.6,
        damage: 1
    },
    // Fire Crawler: stops, and the road cracks and glows orange where spikes will come up, in a row ahead
    // of the hero; then they burst out and stay a while, riding the road toward him. Jump them (the row is
    // long: a double jump, or step forward); a slide does not help. They are part of the road: RAMs do
    // nothing to them, and they hurt no enemy.
    spikes: {
        chance: 0.85,
        triggerAhead: [420, 620],
        telegraph: 0.6,               // s the cracks glow
        count: 3,
        erupt: 220,                   // px ahead of the hero the first spike comes up, at any speed: the crack
                                      // opens that much further on as the road runs during the warning, and
                                      // the road brings them to him (seen coming: time to jump)
        gap: 50,                      // px between two
        rise: 0.12,                   // s to come up
        stay: 1.5,                    // s up
        sink: 0.2,                    // s back down
        scale: 0.6,                   // the frames are up to 112px tall: ~67px
        hitbox: [0.6, 0.7],           // share of the drawn frame: width, height (from the road up)
        recover: 1.4,                 // s it stays while its spikes are up, open to RAMs; then it crawls on
        damage: 1
    },
    // Malware Core: its cannons glow magenta and a warning line shows where the beam will go, high (slide
    // under it) or low (jump it), in turn; then a thick beam. (Parry comes next.)
    beam: {
        chance: 1,
        telegraph: 0.9,               // s: the cannons charge (the laser_charge sound is as long)
        fire: 0.5,                    // s the beam lasts
        recover: 0.8,
        cooldown: 1.4,                // s between the end of one and the warning of the next
        first: 0.8,                   // s after it takes its place before the first
        lanes: { high: 100, low: 28 },   // px above the road where the beam crosses the hero
        width: 30,
        length: 1400,
        damage: 2
    }
};
// Parry (plan §5b): E or the right mouse button (on a touch screen, the button at the bottom right).
// Pressed in the last WINDOW seconds before the boss's beam: the shot never comes, the boss is stunned
// (RAMs hurt it STUN_MULT times), a short freeze, a flash, bonus XP. Pressed at any other time: the parry
// rests for COOLDOWN, so it cannot be spammed. Parry alone never kills it: it does no damage.
export const PARRY = {
    window: 0.25,
    cooldown: 1,
    stun: 1.5,
    stunMult: 2,
    hitStop: 0.08,
    xp: 20,
    // the touch button, in the game's 960×540 (hit: its reach). With the HUD grown on a phone it grows
    // less (maxScale), so it never hides the road ahead; its label still grows to full size
    button: { x: 888, y: 440, r: 46, hit: 80, maxScale: 1.3 }
};
// The hearts (plan §8c.3): how long they shake when he loses one, pop when he gains one, and the pace of
// the pulse of the last heart (turns per second). With reduced motion none of them moves: only colours change.
export const HEARTS = { shake: 0.3, pop: 0.3, popScale: 1.3, pulse: 0.8, spacing: 32, radius: 11 };
// The XP bar (plan §8c.4), under the hearts: where, how big, how fast it fills; the LEVEL UP! banner's time
// and the bar's flash. A level up fills it to the end first, then it starts again from the rest.
export const XP_BAR = { x: 19, y: 50, w: 170, h: 14, fill: 8, color: '#d946ef', banner: 1.2, flash: 0.25 };
// The floating "+XP" (plan §8c.7) over an enemy just beaten (or a perfect parry): at most `max` at once (the
// oldest gives way), each rising `rise` px over `life` s and fading; it drifts back with the road
export const XP_FLOAT = { max: 8, life: 0.9, rise: 44, font: 17, color: '#f0abfc' };
// The boss's life bar (plan §8c.7), over its head while it stands: its size, the gap above the head, and
// the pale trail of the damage just done, which waits `hold` s and then drains at `drain` of the bar per s
export const BOSS_BAR = { w: 150, h: 10, gap: 16, color: '#e11d48', trail: '#fde68a', hold: 0.35, drain: 0.9 };
// The pause button (plan §8c.2), top right of the world: its size in the game's 960×540, and the least its
// reach may be on the screen in CSS px (a finger needs 44), whatever the size the canvas is shown at.
export const PAUSE_BUTTON = { x: 927, y: 33, size: 34, minHit: 44 };
// The sound button, left of the pause button (the same size and reach): the sound on or off, like M
export const SOUND_BUTTON = { x: 879, y: 33, size: 34, minHit: 44 };
export const DIRECTOR = {
    rest: 0.8                         // s after one attack ends before another may start (one at a time)
};

// What comes, and when. Zones every zoneM metres; each zone lists who may appear in it (the last entry
// holds for every later zone). Spawns never closer than gapM[0] metres, and not before firstM.
export const SPAWNS = {
    firstM: 60,
    gapM: [25, 45],
    zoneM: 500,
    // from 500 m the Blue Runners and the Spy Drones too (asked 2026-11-27: the drones sooner, were 1000 m)
    zones: [['orangeBot'], ['orangeBot', 'orangeBot', 'blueRunner', 'spyDrone'], ['orangeBot', 'orangeBot', 'blueRunner', 'spyDrone'],
        ['orangeBot', 'blueRunner', 'spyDrone', 'fireCrawler']],      // from 1500 m the Fire Crawlers
    pool: 6,
    boss: { firstM: 1000, everyM: 1000 },   // a Malware Core every 1000 m; while it stands, nothing else comes
    spikes: 6                       // spikes on the road at once (two rows)
};
// Obstacles on the road (plan §6, §6c): jumped over (barrier) or slid under (the rest). Their art is
// assets/obstacles.webp (tests/tools/build-obstacles.py). hit: [x, y, w, h] in px of the frame, the only part
// that hurts: the boom gate's post and the laser grid's pillars stand at the far edge of the road, out of his
// way. Every slide obstacle leaves CLEARANCE px free over the road: he stands 118 px tall and slides at 62.
// Under one he stays down until he is out (a slide alone is too short for a long bar). scale: drawn this size
// (the barrier at 0.8: a full jump keeps him over its 50 px for ~190 px of road at the slowest, it is 116 wide).
export const CLEARANCE = 100;
export const OBSTACLES = {
    barrier: { role: 'jump', frame: 'barrier', hit: [8, 19, 153, 68], scale: 0.8, damage: 1 },
    boomGate: { role: 'slide', frame: 'boom_gate', hit: [81, 56, 315, 32], damage: 1 },
    cables: { role: 'slide', frame: 'cables', hit: [0, 20, 320, 32], hang: true, damage: 1 },
    sign: { role: 'slide', frame: 'sign', hit: [0, 56, 280, 80], hang: true, damage: 1 },
    // the beam between its pillars: off, then its lenses blink (warn), then on; it hurts only while on
    laserGrid: { role: 'slide', frame: 'laser_off', lit: 'laser_on', hit: [135, 76, 333, 10], damage: 1,
        cycle: { off: 0.8, warn: 0.3, on: 1.2 } }
};
// Where they come: from firstM, every gapM metres (× the difficulty's gapScale), the kinds by zones of
// SPAWNS.zoneM; never while a boss stands, and a slide one never while a laser (Spy Drone, boss) is about.
// A faster pace (asked 2026-11-27): close together, but never closer to the last one than minGap px or
// minGapS seconds of road at the speed then, whichever is more: room to land from a jump before the next.
// cars: the flying cars far behind (decor, no hitbox).
export const OBSTACLE_SPAWNS = {
    firstM: 70,
    gapM: [26, 46],
    zones: [['barrier'], ['barrier', 'boomGate'], ['barrier', 'boomGate', 'cables', 'sign'],
        ['barrier', 'boomGate', 'cables', 'sign', 'laserGrid']],
    minGap: 400,
    minGapS: 1.0,
    pool: 4,
    cars: { pool: 3, every: [3, 8], parallax: 0.55, y: [285, 345], scale: [0.4, 0.6], speed: [60, 160], back: 0.3 }
};
// Platforms in the air (plan §6b): one-way (he lands from above, passes up through from below), riding the
// road. heights: px of their top over the road; the high one is reached with a single jump (its peak ~185,
// 45 px to spare: the plan's 170 + 40 would need the double). pieces: a left end, middles, a right end, from
// pieces[0] to pieces[1] in all. Breakable: cracks crack s after he steps on it, then falls. Never over an
// obstacle; from firstM, every gapM metres.
export const PLATFORMS = {
    heights: [90, 140],
    pieces: [3, 8],
    breakable: { chance: 0.25, crack: 0.6, fall: 900 },
    firstM: 200,
    gapM: [45, 90],
    pool: 4,
    drop: 0.25                        // s after ↓ on one, he falls through it (and any under it)
};
export const HIT_FLASH = 0.08;

// Difficulty (plan §5, step 8): over the first rampM metres the road speeds up and the enemies come closer
// together, then it holds (the zones above bring the new kinds). Every warning stays as long in seconds,
// and the spikes keep their distance whatever the speed, so it gets faster, never unfair.
export const DIFFICULTY = {
    speed: [300, 450],                // px/s of the road: at the start, at its fastest
    rampM: 3000,
    gapScale: [1, 0.75]               // × the metres between two enemies (SPAWNS.gapM)
};
// The three levels, chosen in the menu (plan §9): each a preset over the numbers above, no code of its own.
// speed: the road's [start, fastest] px/s; gap: × the metres between enemies; enemyHp: × their life (rounded
// up); attackAll: every enemy attacks (else its own chance); hearts: his life; drops: × the chance an enemy
// drops a power-up; bossEveryM: the first boss there, and one every so many metres after; xp: × all XP.
// Fairness: no level shortens a warning (every telegraph stays ≥ 0.5 s): it is speed, numbers and stamina.
export const LEVELS = {
    medium: { label: 'MEDIUM', color: '#22d3ee', speed: [300, 450], gap: 1, enemyHp: 1, attackAll: false, hearts: 3, drops: 1, bossEveryM: 1000, xp: 1 },
    hard: { label: 'HARD', color: '#fb923c', speed: [340, 520], gap: 0.8, enemyHp: 1.5, attackAll: true, hearts: 3, drops: 0.75, bossEveryM: 800, xp: 1.5 },
    insane: { label: "DON'T EVEN TRY IT", color: '#f43f5e', speed: [380, 600], gap: 0.6, enemyHp: 2, attackAll: true, hearts: 1, drops: 0.5, bossEveryM: 600, xp: 2 }
};
let current = 'medium';
export const setLevel = (id) => { if (LEVELS[id]) current = id; };
export const levelId = () => current;
export const level = () => LEVELS[current];

// How hard it is at distM metres, on the chosen level: { speed, gapScale }; one object, reused
const now = { speed: 0, gapScale: 1 };
export function difficulty(distM) {
    const k = Math.min(1, Math.max(0, distM / DIFFICULTY.rampM)), L = LEVELS[current];
    now.speed = L.speed[0] + (L.speed[1] - L.speed[0]) * k;
    now.gapScale = (DIFFICULTY.gapScale[0] + (DIFFICULTY.gapScale[1] - DIFFICULTY.gapScale[0]) * k) * L.gap;
    return now;
}        // s an enemy shows white when hit
