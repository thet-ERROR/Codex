// js/modules/gallery.js
import { state } from '../state.js';
import { t, getLang } from '../i18n.js';
import { esc, formatPrice, priceCentsOf, stockState, stockLabel, membersOnlyActive, PACK_ICONS, conditionHTML } from '../utils.js';

// --- EXTRAS: normalisation, pricing, image sets ---

// PCs created before the options field existed come back without it, so every read goes through
// here and lands on the same defaults the backend schema declares.
const DEFAULT_OPTIONS = {
    storage: { enabled: true, hdd: 50, ssd: 80 },
    proConfig: { enabled: false },
    paint: { enabled: false, colorName: '', colorNameEl: '', colorHex: '#1a1a1a', price: 40, leadTimeHours: 48, images: [] }
};

export function getOptions(pc) {
    const o = (pc && pc.options) || {};
    return {
        storage: { ...DEFAULT_OPTIONS.storage, ...(o.storage || {}) },
        proConfig: { ...DEFAULT_OPTIONS.proConfig, ...(o.proConfig || {}) },
        paint: { ...DEFAULT_OPTIONS.paint, ...(o.paint || {}) }
    };
}

function paintName(opts) {
    const isGreek = getLang() === 'el';
    return (isGreek && opts.paint.colorNameEl) ? opts.paint.colorNameEl : (opts.paint.colorName || '');
}

// The image set currently on show: the painted photos while Custom Paint is on (and the admin
// actually supplied some), otherwise the stock photos.
export function getActiveImages(pc) {
    if (!pc) return [];
    const opts = getOptions(pc);
    if (state.build.paint && opts.paint.enabled && opts.paint.images.length) return opts.paint.images;
    return pc.images || [];
}

// Base price + every selected extra. Single source of truth for the live price, the breakdown
// line, the cart entry and the WhatsApp order message. Everything here is in CENTS: the base comes
// from priceCents, and the extras — stored as whole euros, since the admin types them as such —
// are converted on the way in, so no caller ever mixes the two units.
const eurosToCents = (euros) => Math.round((Number(euros) || 0) * 100);

export function getBreakdown() {
    const pc = state.currentGalleryPC;
    if (!pc) return { base: 0, lines: [], total: 0 };
    const opts = getOptions(pc);
    const base = priceCentsOf(pc);
    const lines = [];

    if (opts.storage.enabled && state.build.storage === 'hdd' && opts.storage.hdd > 0) {
        lines.push({ key: 'storage', label: t('storageOptHdd'), price: eurosToCents(opts.storage.hdd) });
    }
    if (opts.storage.enabled && state.build.storage === 'ssd' && opts.storage.ssd > 0) {
        lines.push({ key: 'storage', label: t('storageOptSsd'), price: eurosToCents(opts.storage.ssd) });
    }
    if (opts.proConfig.enabled && state.build.proConfig) {
        lines.push({ key: 'proConfig', label: t('proConfigTitle'), price: eurosToCents(state.proConfigPrice) });
    }
    if (opts.paint.enabled && state.build.paint) {
        const name = paintName(opts);
        lines.push({ key: 'paint', label: name ? `${t('paintTitle')} — ${name}` : t('paintTitle'), price: eurosToCents(opts.paint.price) });
    }

    return { base, lines, total: lines.reduce((sum, l) => sum + l.price, base) };
}

// The block under the price is two tabs: the PC's brief ("unit data", as on the stage card) and its
// extras. Opens on the brief; resets on every openGallery, survives a language switch.
let ygTab = 'lore';

// Builds that block for the PC currently open. Called on openGallery and again on a language switch
// (prices/hours are baked into the strings, so data-i18n can't cover them).
export function renderExtras() {
    const host = document.getElementById('yg-extras-section');
    const pc = state.currentGalleryPC;
    if (!host || !pc) return;

    const opts = getOptions(pc);
    const showStorage = opts.storage.enabled && (opts.storage.hdd > 0 || opts.storage.ssd > 0);
    const showPro = !!opts.proConfig.enabled;
    const showPaint = !!opts.paint.enabled;
    const hasExtras = showStorage || showPro || showPaint;
    if (!hasExtras) ygTab = 'lore';

    host.classList.remove('hidden');
    host.classList.toggle('no-extras', !hasExtras);

    const isGreek = getLang() === 'el';
    const lore = (isGreek && pc.loreEl) ? pc.loreEl : (pc.lore || t('loreFallback'));
    const tab = (id, icon, label, extra = '') => `
        <button type="button" class="yg-tab${ygTab === id ? ' active' : ''}" role="tab" id="yg-tab-${id}" aria-controls="yg-panel-${id}"
            aria-selected="${ygTab === id}" tabindex="${ygTab === id ? 0 : -1}" data-yg-tab="${id}">
            <i class="${icon}"></i><span>${esc(label)}</span>${extra}
        </button>`;

    let extrasHtml = '';

    if (showStorage) {
        const hddOpt = opts.storage.hdd > 0
            ? `<option value="hdd" ${state.build.storage === 'hdd' ? 'selected' : ''}>${esc(t('storageOptHdd'))} (+${formatPrice(eurosToCents(opts.storage.hdd))})</option>` : '';
        const ssdOpt = opts.storage.ssd > 0
            ? `<option value="ssd" ${state.build.storage === 'ssd' ? 'selected' : ''}>${esc(t('storageOptSsd'))} (+${formatPrice(eurosToCents(opts.storage.ssd))})</option>` : '';
        extrasHtml += `
        <div class="yg-extra-block">
            <div class="yg-storage-label">${esc(t('storageLabel'))}</div>
            <select class="yg-storage-select" id="storage-select" onchange="onStorageChange(this.value)">
                <option value="" ${!state.build.storage ? 'selected' : ''}>${esc(t('storageOptStandard'))}</option>
                ${hddOpt}${ssdOpt}
            </select>
        </div>`;
    }

    if (showPro) {
        extrasHtml += `
        <label class="yg-extra-toggle">
            <input type="checkbox" id="opt-proconfig" ${state.build.proConfig ? 'checked' : ''} onchange="onProConfigChange(this.checked)">
            <span class="yg-extra-body">
                <span class="yg-extra-title">${esc(t('proConfigTitle'))}</span>
            </span>
            <span class="yg-extra-price">+${formatPrice(eurosToCents(state.proConfigPrice))}</span>
        </label>`;
    }

    if (showPaint) {
        const name = paintName(opts);
        extrasHtml += `
        <label class="yg-extra-toggle">
            <input type="checkbox" id="opt-paint" ${state.build.paint ? 'checked' : ''} onchange="onPaintChange(this.checked)">
            <span class="yg-extra-body">
                <span class="yg-extra-title">
                    <span class="yg-paint-swatch" style="background:${esc(opts.paint.colorHex || '#1a1a1a')}"></span>
                    ${esc(t('paintTitle'))}${name ? ' — ' + esc(name) : ''}
                </span>
            </span>
            <span class="yg-extra-price">+${formatPrice(eurosToCents(opts.paint.price))}</span>
        </label>`;
    }

    extrasHtml += `<div class="yg-price-breakdown" id="yg-price-breakdown"></div>`;

    // Both panels share one grid cell (card-front.css), so the block is as tall as the taller of
    // the two and switching tabs never makes the card jump
    host.innerHTML = `
        ${hasExtras ? `<div class="yg-tabs" role="tablist">
            ${tab('lore', 'ph-fill ph-scroll', t('inspectTabLore'))}
            ${tab('extras', 'ph-fill ph-gear-six', t('extrasLabel'), '<span class="yg-tab-count" id="yg-tab-count" hidden></span>')}
        </div>` : ''}
        <div class="yg-tab-panels">
            <div class="yg-tab-panel yg-lore${ygTab === 'lore' ? ' active' : ''}" id="yg-panel-lore" ${hasExtras ? 'role="tabpanel" aria-labelledby="yg-tab-lore"' : ''}>
                <div class="yg-lore-title">${esc(t('classifiedBrief'))}</div>
                <div class="yg-lore-text">${esc(lore)}</div>
                <button type="button" class="yg-lore-more" hidden>${esc(t('briefMore'))}</button>
            </div>
            ${hasExtras ? `<div class="yg-tab-panel yg-extras${ygTab === 'extras' ? ' active' : ''}" id="yg-panel-extras" role="tabpanel" aria-labelledby="yg-tab-extras">${extrasHtml}</div>` : ''}
        </div>`;

    // "More" only when the 3-line clamp actually cut something (as on the stage card). Measured a frame
    // later: measuring now would force a second full layout inside the tap that opens INSPECT (the
    // open animation already measures once), and that was most of the delay before the card moved.
    const text = host.querySelector('.yg-lore-text');
    const more = host.querySelector('.yg-lore-more');
    if (text && more) requestAnimationFrame(() => {
        if (text.isConnected && !text.closest('.yg-lore.expanded')) more.hidden = text.scrollHeight <= text.clientHeight + 1;
    });
    updatePrice();
}

// The stage card's Extras rows: INSPECT opens straight on the tab where the choices are made
export function openGalleryExtras() {
    openGallery();
    setYgTab('extras');
}
window.openGalleryExtras = openGalleryExtras;

function setYgTab(id, { focus = false } = {}) {
    const host = document.getElementById('yg-extras-section');
    if (!host || !host.querySelector(`[data-yg-tab="${id}"]`)) return;
    ygTab = id;
    host.querySelectorAll('[data-yg-tab]').forEach(b => {
        const on = b.dataset.ygTab === id;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
    });
    host.querySelectorAll('.yg-tab-panel').forEach(p => p.classList.toggle('active', p.id === `yg-panel-${id}`));
    // Measured now that the brief is on show — a hidden panel's text has no height to compare
    const text = host.querySelector('.yg-lore-text');
    const more = host.querySelector('.yg-lore-more');
    if (id === 'lore' && text && more && !host.querySelector('.yg-lore.expanded')) more.hidden = text.scrollHeight <= text.clientHeight + 1;
}

document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('#yg-extras-section [data-yg-tab]');
    if (tabBtn) { if (window.playClick) window.playClick(); setYgTab(tabBtn.dataset.ygTab); return; }
    const more = e.target.closest('#yg-extras-section .yg-lore-more');
    if (more) {
        if (window.playClick) window.playClick();
        const open = more.closest('.yg-lore').classList.toggle('expanded');
        more.textContent = open ? t('briefLess') : t('briefMore');
    }
});
document.addEventListener('keydown', (e) => {
    const tabBtn = e.target.closest && e.target.closest('#yg-extras-section [data-yg-tab]');
    if (!tabBtn || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    setYgTab(tabBtn.dataset.ygTab === 'lore' ? 'extras' : 'lore', { focus: true });
});

export function onStorageChange(value) {
    state.build.storage = value || '';
    updatePrice();
}

export function onProConfigChange(checked) {
    state.build.proConfig = !!checked;
    updatePrice();
    // Unlike paint this isn't a consent gate — the toggle applies immediately either way — but
    // turning it on surfaces what it actually does now that the subtitle line is gone.
    if (checked) openProConfigInfo();
}

// Checking the box doesn't commit anything yet — it opens the consent modal (made-to-order,
// no 14-day withdrawal) and only acceptPaintConsent()/declinePaintConsent() decide the outcome.
// This also keeps the extras block a fixed height: nothing expands inline and shoves the photo
// out of view, which is what an inline notice used to do.
export function onPaintChange(checked) {
    if (checked) {
        const pc = state.currentGalleryPC;
        if (!pc) return;
        const opts = getOptions(pc);
        const leadEl = document.getElementById('paint-consent-lead');
        if (leadEl) leadEl.textContent = t('paintLeadTime', { hours: opts.paint.leadTimeHours });
        const legalEl = document.getElementById('paint-consent-legal');
        if (legalEl) legalEl.innerHTML = t('paintNoReturnText');
        if (window.openModal) window.openModal('paint-consent-modal');
    } else {
        state.build.paint = false;
        state.galleryIndex = 0;
        updateGalleryImage();
        updateGalleryArrows();
        updatePrice();
    }
}

export function acceptPaintConsent() {
    state.build.paint = true;
    state.galleryIndex = 0;
    updateGalleryImage();
    updateGalleryArrows();
    updatePrice();
    if (window.closeModal) window.closeModal('paint-consent-modal');
}

// Also wired to the modal's own X button, so dismissing it any way reverts the checkbox rather
// than leaving it visually checked while state.build.paint is still false.
export function declinePaintConsent() {
    state.build.paint = false;
    const cb = document.getElementById('opt-paint');
    if (cb) cb.checked = false;
    if (window.closeModal) window.closeModal('paint-consent-modal');
}

export function openProConfigInfo() {
    if (window.openModal) window.openModal('proconfig-info-modal');
}

// pc is passed explicitly only by the community drop (js/modules/vote.js openVoteGallery);
// catalog cards call this with no argument and get the currently carousel-selected build.
export function openGallery(pc, opts) {
    state.currentGalleryPC = pc || state.filtered[state.index];
    if(!state.currentGalleryPC) return;
    // A card closing a moment ago is still shrinking away — finish that first
    finishClose();
    // What the INSPECT card grows out of: the stage card, or the vote card for the vote drop.
    // Opened from elsewhere (the VS comparison) it just rises in place.
    galleryOrigin = !pc ? document.getElementById('main-card')
        : (pc.isVoteEvent ? document.getElementById('vote-container') : null);

    // Vote mode: gold/purple dress, and nothing configurable — the drop isn't for sale yet
    const isVote = !!state.currentGalleryPC.isVoteEvent;
    const cardEl = document.getElementById('yg-card');
    if (cardEl) {
        cardEl.classList.toggle('vote-mode', isVote);
        cardEl.classList.toggle('vote-locked', isVote && !state.currentGalleryPC.voteSecured);
    }
    // Reset FPS panel state σε κάθε άνοιγμα κάρτας
    const fpsPanelReset = document.getElementById('fps-panel');
    if (fpsPanelReset) fpsPanelReset.classList.remove('active');
    const benchBtnReset = document.getElementById('bench-toggle-btn');
    if (benchBtnReset) setBenchBtn(benchBtnReset, false);
    state.galleryIndex = 0;
    // Every build starts unconfigured — extras never leak from the previously viewed PC
    state.build = { storage: '', proConfig: false, paint: false };

    const cardInner = document.getElementById('yg-card');
    if(cardInner) cardInner.classList.remove('flipped');

    // The title bar's round badge: the same kind-of-build icon as on the stage card
    const attrIcon = document.querySelector('#yg-attr i');
    if (attrIcon) attrIcon.className = 'ph-fill ' + (PACK_ICONS[state.currentGalleryPC.category] || PACK_ICONS.drop);

    // The wishlist target shows whether this PC is already on the list. "still" keeps it from spinning
    // just because the card opened — it only spins when pressed (card-body of tcg-card.css)
    const lockBtn = document.querySelector('.yg-target-lock');
    if (lockBtn) {
        const pid = state.currentGalleryPC._id || state.currentGalleryPC.id;
        lockBtn.classList.add('still');
        lockBtn.classList.toggle('locked', state.wishlist.some(p => (p._id || p.id) === pid));
    }

    // 1. Basic Info
    const elTitle = document.getElementById('yg-title');
    if(elTitle) elTitle.innerText = state.currentGalleryPC.name; 
    const elBackTitle = document.getElementById('yg-back-title');
    if(elBackTitle) elBackTitle.innerText = state.currentGalleryPC.name;
    
    const elDesc = document.getElementById('yg-desc');
    if(elDesc) elDesc.innerText = state.currentGalleryPC.description || (window.t ? window.t('descFallback') : "Detailed specifications for this system.");

    const elTag = document.getElementById('yg-tagline');
    if(elTag) elTag.innerText = state.currentGalleryPC.tagline || (window.t ? window.t('taglineFallback') : "AUTHORIZED SYSTEM BUILD");

    // priceCentsOf, not .price.replace(): the vote drop and any PC saved without a price have no
    // `price` string at all, and calling .replace on undefined threw and aborted opening the card.
    const elLivePrice = document.getElementById('yg-price-live');
    // A community drop without a price is "coming soon", not 0,00 €
    if(elLivePrice) elLivePrice.innerText = state.currentGalleryPC.priceTbd ? t('votePriceTbd') : formatPrice(priceCentsOf(state.currentGalleryPC));
    const elCond = document.getElementById('yg-cond');
    if (elCond) elCond.innerHTML = conditionHTML(state.currentGalleryPC);
    
    // Builds the extras this particular PC offers, then prices them (sets #yg-price-live).
    // Skipped for the vote drop, which has nothing to configure.
    if (isVote) {
        const extrasHost = document.getElementById('yg-extras-section');
        if (extrasHost) extrasHost.innerHTML = '';
    } else {
        ygTab = 'lore'; // every PC opens on its brief
        renderExtras();
    }

    // 2. Power Bar & Tier Badge
    let mScore = state.currentGalleryPC.multitasking || 0;
    
    const powerFill = document.getElementById('g-power-fill');
    if(powerFill) powerFill.style.width = mScore + "%";

    let tier = mScore > 80 ? 'S-TIER' : (mScore > 50 ? 'A-TIER' : 'B-TIER');

    // 3. Image & Watermark
    const elImg = document.getElementById('yg-main-img');
    if(elImg) elImg.src = getActiveImages(state.currentGalleryPC)[0] || 'assets/images/bg.jpg';
    updateGalleryArrows();
    
    const elWater = document.getElementById('g-watermark');
    if(elWater) elWater.innerText = state.currentGalleryPC.name;

    // 4. Quick Spec Pills
    let cpuText = state.currentGalleryPC.specs && state.currentGalleryPC.specs.cpu ? state.currentGalleryPC.specs.cpu.split(' ').slice(0,2).join(' ') : 'CPU';
    let gpuText = state.currentGalleryPC.specs && state.currentGalleryPC.specs.gpu ? state.currentGalleryPC.specs.gpu.split(' ').slice(0,2).join(' ') : 'GPU';
    let ramText = state.currentGalleryPC.specs && state.currentGalleryPC.specs.ram ? state.currentGalleryPC.specs.ram.split(' ')[0] : 'RAM';
    
    const elQuickSpecs = document.getElementById('yg-quick-specs');
    if(elQuickSpecs) {
        elQuickSpecs.innerHTML = `
            <div class="yg-spec-badge"><div class="yg-spec-icon">⚙️</div><span>${esc(cpuText)}</span></div>
            <div class="yg-spec-badge"><div class="yg-spec-icon">🎮</div><span>${esc(gpuText)}</span></div>
            <div class="yg-spec-badge"><div class="yg-spec-icon">💾</div><span>${esc(ramText)}</span></div>
        `;
    }

    // 5. Stock Status — the old code styled a stock box that index.html doesn't have, and only set the
    // cart button's disabled state inside that missing box's branch, so a sold-out PC's button stayed
    // live. Now the button itself says why it can't be pressed.
    const addBtn = document.getElementById('yg-add-cart');
    if (addBtn && !state.currentGalleryPC.isVoteEvent) {
        const st = stockState(state.currentGalleryPC);
        const blocked = st === 'out' || st === 'soon';
        addBtn.disabled = blocked;
        // Early access: still pressable for a guest — it takes them to sign in
        const membersGate = !blocked && membersOnlyActive(state.currentGalleryPC) && !(state.isLoggedIn && state.emailVerified);
        addBtn.textContent = blocked ? stockLabel(state.currentGalleryPC) : (membersGate ? t('membersOnlyBtn') : t('addToCartBtn'));
    }
    
// 6. Back Side Detailed Specs (Yu-Gi-Oh style: stars + stat boxes + spec items + flavor text)
    let backH = "";

    // Rarity stars ανάλογα με tier


    if (state.currentGalleryPC.specs) {
        const specs = state.currentGalleryPC.specs;

        // CPU/GPU σε ξεχωριστά "stat boxes" (ATK/DEF style)
        if (specs.cpu || specs.gpu) {
            backH += `<div class="yg-stat-highlight">`;
            if (specs.cpu) backH += `<div class="yg-stat-box"><div class="label">${esc(t('cpuPower'))}</div><div class="value">${esc(specs.cpu)}</div></div>`;
            if (specs.gpu) backH += `<div class="yg-stat-box"><div class="label">${esc(t('gpuPower'))}</div><div class="value">${esc(specs.gpu)}</div></div>`;
            backH += `</div>`;
        }

        // Τα υπόλοιπα specs (εκτός cpu/gpu που ήδη δείξαμε πάνω)
        for (const [k, v] of Object.entries(specs)) {
            if (k === 'cpu' || k === 'gpu') continue;
            const safeKey = esc(k).replace(/'/g, "\\'");
            backH += `
            <div class="yg-spec-item">
                <div class="yg-spec-label">
                    ${esc(k.toUpperCase())}
                    <i class="ph-bold ph-info yg-info-btn" onclick="playClick(); openSpecInfo('${safeKey}')"></i>
                </div>
                <div class="yg-spec-value">${esc(v)}</div>
            </div>`;
        }
    }

    // Flavor text — δικό του αν υπάρχει, αλλιώς auto-generate ανά tier
    // (i18n keys flavorS1…flavorB2, in both languages)
    const flavorPool = {
        'S-TIER': [t('flavorS1'), t('flavorS2')],
        'A-TIER': [t('flavorA1'), t('flavorA2')],
        'B-TIER': [t('flavorB1'), t('flavorB2')]
    };
    let flavor = state.currentGalleryPC.flavorText;
    if (!flavor) {
        const pool = flavorPool[tier] || flavorPool['B-TIER'];
        flavor = pool[Math.floor(Math.random() * pool.length)];
    }
    backH += `<div class="yg-flavor-text">${esc(flavor)}</div>`;

    const elSpecsBack = document.getElementById('yg-specs-back');
    if(elSpecsBack) elSpecsBack.innerHTML = backH;
// 7. FPS Panel Data — sorted by score, top result highlighted
    let benchH = "";
    const fpsData = state.currentGalleryPC.fps || [];
    if (fpsData.length > 0) {
        const sorted = [...fpsData].sort((a, b) => parseInt(b.score) - parseInt(a.score));
        sorted.forEach((f, idx) => {
            const game = String(f.game || '');
            let settings = t('fpsSetLow');
            if (game.toLowerCase().includes('cyberpunk') || game.toLowerCase().includes('gta')) settings = t('fpsSetHigh');
            const bestBadge = idx === 0 ? `<span class="yg-fps-best-badge">${esc(t('fpsBest'))}</span>` : '';
            benchH += `
            <div class="yg-fps-row ${idx === 0 ? 'yg-fps-top' : ''}">
                <div>
                    <div class="yg-fps-game">${esc(game)}${bestBadge}</div>
                    <div class="yg-fps-settings">${settings}</div>
                </div>
                <div class="yg-fps-score">${Number(f.score) || 0}<span class="yg-fps-unit"> FPS</span></div>
            </div>`;
        });
    } else {
        benchH = "<div style='color:#888; font-size:0.8rem; font-style:italic; text-align:center; padding:30px 20px;'>" + esc(t('fpsNoData')) + "</div>";
    }
    const elFpsList = document.getElementById('yg-fps-list');
    if (elFpsList) elFpsList.innerHTML = benchH;

    if (opts && opts.prime) return;   // filled and laid out, not shown (primeGallery below)
    if(window.openModal) window.openModal('gallery-overlay');
    playOpen();
}

// The first INSPECT of a visit cost three to four times a later one: the card's text had never been
// shaped, its two faces never laid out, its photo never decoded. So the card is filled once with the
// first PC while the page is idle — it is in the layout all the time, only hidden (inspect-hud.css) —
// and the first tap is as quick as any other. Nothing the visitor sees changes, and the state the fill
// touches is put back.
let primed = false;
function primeGallery() {
    const overlay = document.getElementById('gallery-overlay');
    if (primed || !state.filtered.length || (overlay && overlay.style.display === 'flex')) return;
    primed = true;
    const keep = { pc: state.currentGalleryPC, build: state.build, index: state.galleryIndex, origin: galleryOrigin };
    try { openGallery(state.filtered[0], { prime: true }); } catch (e) { /* the real open will say what's wrong */ }
    state.currentGalleryPC = keep.pc; state.build = keep.build; state.galleryIndex = keep.index; galleryOrigin = keep.origin;
}
(function schedulePrime(tries) {
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    setTimeout(() => idle(() => {
        primeGallery();
        if (!primed && tries > 0) schedulePrime(tries - 1);   // the catalogue hasn't arrived yet (a cold server)
    }, { timeout: 3000 }), 2500);
})(8);

// --- OPEN / CLOSE: the card on the stage becomes the INSPECT card (plan 1β) ---
// The INSPECT card starts exactly over the card that was tapped — same position and size — and grows
// into place while the backdrop fades in and a strip of light runs across the foil. Closing plays it
// backwards into the same card. A FLIP morph: the final layout is measured once, and only transform
// and opacity animate (on #yg-morph, a wrapper — #yg-card keeps its own flip transform). Nothing moves
// for prefers-reduced-motion. If the origin card isn't on screen it simply rises and fades in.
const MOTION_OFF = window.matchMedia('(prefers-reduced-motion: reduce)');
let galleryOrigin = null;
let closing = null;   // { anims, done } while the close animation runs

function originRect() {
    const el = galleryOrigin;
    if (!el || !el.isConnected || el.offsetParent === null) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= window.innerHeight) return null;
    return r;
}

// The transform that puts the morph wrapper (laid out at `to`) exactly over `from`
function flipFrom(from, to) {
    const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
    const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

// While INSPECT is open the page under it is switched off (body.inspect-solo, tcg-card.css): hidden and
// its animations paused (the background video is paused by ui-lock.js, as behind every window). The
// overlay covers the whole screen anyway, but what is under it was still drawn on every frame (stage
// card, glows) — on a slow machine that took the flip from ~70 frames to ~6. It comes back just before
// the close animation starts, so the card still shrinks into a page that is there.
function setSolo(on) {
    const had = document.body.classList.contains('inspect-solo');
    if (on === had) return;
    const overlay = document.getElementById('gallery-overlay');
    if (on && (!overlay || overlay.style.display !== 'flex' || closing)) return;   // closed again in the meantime
    document.body.classList.toggle('inspect-solo', on);
}

function playOpen() {
    if (MOTION_OFF.matches) { setSolo(true); return; }
    const morph = document.getElementById('yg-morph');
    const overlay = document.getElementById('gallery-overlay');
    if (!morph || !overlay || !morph.animate) { setSolo(true); return; }
    morph.getAnimations().forEach(a => a.cancel());   // a leftover from a quick close-and-reopen
    overlay.getAnimations().forEach(a => a.cancel());
    const to = morph.getBoundingClientRect();
    if (!to.width || !to.height) { setSolo(true); return; }
    const from = originRect();
    const start = from ? { transform: flipFrom(from, to), opacity: 0.7 } : { transform: 'translateY(24px) scale(0.94)', opacity: 0 };
    const grow = morph.animate([start, { transform: 'none', opacity: 1 }], { duration: from ? 460 : 320, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' });
    // The page under the card is only needed while the card grows out of it
    grow.onfinish = () => setSolo(true);
    overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
    const card = document.getElementById('yg-card');
    if (card) {
        card.classList.remove('sheen');
        void card.offsetWidth;            // restart the sweep if it's still running
        card.classList.add('sheen');
        setTimeout(() => card.classList.remove('sheen'), 1000);
    }
}

// Called by closeModal('gallery-overlay') (modals.js). Returns true when it takes care of hiding the
// overlay itself — after the shrink — and false when the caller should hide it now.
export function animateGalleryClose(hide) {
    setSolo(false);   // every close comes through here (modals.js closeModal): the page is back first
    if (closing) { finishClose(); return true; }
    const morph = document.getElementById('yg-morph');
    const overlay = document.getElementById('gallery-overlay');
    if (MOTION_OFF.matches || !morph || !overlay || !morph.animate || overlay.style.display !== 'flex') return false;
    // Closed while still growing: stop that, so the card is measured where it really sits
    morph.getAnimations().forEach(a => a.cancel());
    overlay.getAnimations().forEach(a => a.cancel());
    const to = morph.getBoundingClientRect();
    if (!to.width || !to.height) return false;
    const from = originRect();
    const end = from ? { transform: flipFrom(from, to), opacity: 0.6 } : { transform: 'translateY(24px) scale(0.94)', opacity: 0 };
    overlay.style.pointerEvents = 'none';  // a tap during the shrink lands on the page, not on the closing card
    const anims = [
        morph.animate([{ transform: 'none', opacity: 1 }, end], { duration: from ? 340 : 240, easing: 'cubic-bezier(0.4, 0, 0.7, 0.2)', fill: 'forwards' }),
        overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: from ? 340 : 240, easing: 'ease-in', fill: 'forwards' })
    ];
    const done = () => {
        if (!closing) return;
        closing = null;
        hide();
        overlay.style.pointerEvents = '';
        anims.forEach(a => a.cancel());   // drop the end pose, so the next open starts clean
    };
    closing = { anims, done };
    anims[0].onfinish = done;
    setTimeout(done, 700);                // safety net (hidden tab, cancelled animation)
    return true;
}

function finishClose() {
    if (closing) closing.done();
}

// The part's icon in the component window (Phosphor duotone; every one is in css/base/phosphor.css)
const SPEC_ICONS = { cpu: 'ph-cpu', gpu: 'ph-graphics-card', ram: 'ph-memory', ssd: 'ph-hard-drives', mobo: 'ph-circuitry', psu: 'ph-lightning', case: 'ph-desktop-tower' };

// The (i) beside a spec on the card's back: what this system has, what the part does in plain words (always
// there, so the window is never empty), and the admin's own note on this system's part when there is one
export function openSpecInfo(key) {
    const pc = state.currentGalleryPC;
    if(!pc) return;
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const names = t('specName'), what = t('specWhat');
    set('spec-info-title', (names && names[key]) || t('specInfoTitle', { key: key.toUpperCase() }));
    set('spec-info-value', (pc.specs && pc.specs[key]) || '');
    set('spec-info-what', (what && what[key]) || '');
    const ico = document.getElementById('spec-info-ico');
    if (ico) ico.className = 'ph-duotone ' + (SPEC_ICONS[key] || 'ph-cpu');
    // specDetails is a Map on the server: it arrives as a plain object
    const note = pc.specDetails && typeof pc.specDetails[key] === 'string' ? pc.specDetails[key].trim() : '';
    set('spec-info-desc', note);
    const noteBox = document.getElementById('spec-info-note');
    if (noteBox) noteBox.hidden = !note;
    if(window.openModal) window.openModal('spec-info-modal');
}

export function updatePrice() {
    if(!state.currentGalleryPC) return;
    const { base, lines, total } = getBreakdown();

    const liveP = document.getElementById('yg-price-live');
    if(liveP) liveP.innerText = formatPrice(total);

    const bd = document.getElementById('yg-price-breakdown');
    if (bd) {
        bd.hidden = lines.length === 0;
        bd.innerHTML = lines.length === 0 ? '' :
            `<div class="yg-bd-row"><span>${esc(t('priceBaseLabel'))}</span><span>${formatPrice(base)}</span></div>` +
            // The storage labels already start with "+" ("+ 1TB HDD") — no second one in front
            lines.map(l => `<div class="yg-bd-row"><span>+ ${esc(String(l.label).replace(/^\+\s*/, ''))}</span><span>+${formatPrice(l.price)}</span></div>`).join('') +
            `<div class="yg-bd-row yg-bd-total"><span>${esc(t('priceTotalLabel'))}</span><span>${formatPrice(total)}</span></div>`;
    }

    // How many extras are picked, on the Extras tab — visible from the brief too
    const count = document.getElementById('yg-tab-count');
    if (count) {
        count.hidden = lines.length === 0;
        count.textContent = String(lines.length);
    }
}

export function toggleCardFlip() {
    const cardInner = document.getElementById('yg-card');
    const fpsPanel = document.getElementById('fps-panel');

    if (fpsPanel && fpsPanel.classList.contains('active')) {
        fpsPanel.classList.remove('active');
        const btn = document.getElementById('bench-toggle-btn');
        if (btn) setBenchBtn(btn, false);
    }

    if (cardInner) {
        const nowFlipped = cardInner.classList.toggle('flipped');
        // Only the flip *to* the spec side counts as reading them
        if (nowFlipped && window.checkAchievement) window.checkAchievement('deep_scan');
    }
}

export function updateGalleryArrows() {
    const imgCount = getActiveImages(state.currentGalleryPC).length;
    const arrowLeft = document.getElementById('yg-arrow-left');
    const arrowRight = document.getElementById('yg-arrow-right');
    if (arrowLeft) arrowLeft.classList.toggle('hidden-arrow', imgCount <= 1);
    if (arrowRight) arrowRight.classList.toggle('hidden-arrow', imgCount <= 1);
    renderGalleryDots(); // called whenever the photo set changes (open, paint on/off)
}

export function updateGalleryImage() {
    const img = document.getElementById('yg-main-img');
    const imgs = getActiveImages(state.currentGalleryPC);
    if (img && imgs.length) img.src = imgs[state.galleryIndex] || imgs[0];
    renderGalleryDots();
}

// One pill per photo under the picture (current one lit) plus "2 / 4". Nothing for a single photo.
export function renderGalleryDots() {
    const box = document.getElementById('yg-img-dots');
    if (!box) return;
    const n = getActiveImages(state.currentGalleryPC).length;
    box.classList.toggle('hidden', n < 2);
    if (n < 2) return;
    if (box.querySelectorAll('.yg-dot').length !== n) {
        box.innerHTML = '<span class="yg-dot"></span>'.repeat(n) + '<span class="yg-img-count"></span>';
    }
    box.querySelectorAll('.yg-dot').forEach((d, i) => d.classList.toggle('active', i === state.galleryIndex));
    box.querySelector('.yg-img-count').textContent = `${state.galleryIndex + 1} / ${n}`;
}

let slideBusy = false;

// d > 0: next photo, d < 0: previous. The current photo slides out the way you're going while the
// next slides in from the other side — the next one is loaded and decoded FIRST, so it never slides
// in as an empty frame. Fast repeated taps skip the animation instead of queueing it.
export async function changeGalleryImage(d) {
    const imgs = getActiveImages(state.currentGalleryPC);
    if (!imgs.length) return;
    const img = document.getElementById('yg-main-img');
    const next = (state.galleryIndex + d + imgs.length) % imgs.length;
    if (imgs.length < 2 || !img || slideBusy || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        state.galleryIndex = next;
        updateGalleryImage();
        return;
    }
    slideBusy = true;
    state.galleryIndex = next;
    renderGalleryDots(); // the pill moves at once
    try {
        const pre = new Image();
        pre.src = imgs[next];
        // Bounded waits: a hidden tab or a slow photo must never leave the slider stuck mid-way
        const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
        await within(pre.decode().catch(() => {}), 1500);
        const dir = d > 0 ? 1 : -1;
        const out = img.animate(
            [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${-dir * 40}px)`, opacity: 0 }],
            { duration: 140, easing: 'ease-in', fill: 'forwards' });
        await within(out.finished.catch(() => {}), 400);
        img.src = imgs[next];
        img.animate(
            [{ transform: `translateX(${dir * 40}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }],
            { duration: 200, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' });
        out.cancel();
    } finally { slideBusy = false; }
}

// Swipe the photo itself on a touch screen (arrows stay for desktop)
document.addEventListener('DOMContentLoaded', () => {
    const frame = document.querySelector('.yg-image-frame');
    if (!frame) return;
    let x0 = null, y0 = 0;
    frame.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    frame.addEventListener('touchend', (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
        x0 = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) changeGalleryImage(dx < 0 ? 1 : -1);
    }, { passive: true });
});

// The FPS button on the spec side: "show" with a crosshair, or "close" with an arrow while the drawer is up
function setBenchBtn(btn, open) {
    btn.innerHTML = open
        ? `<i class="ph-bold ph-arrow-down"></i> ${esc(t('fpsHide'))}`
        : `<i class="ph-bold ph-crosshair"></i> ${esc(t('fpsShow'))}`;
}

export function toggleBenchmarksView() {
    const panel = document.getElementById('fps-panel');
    const btn = document.getElementById('bench-toggle-btn');
    if (!panel || !btn) return;

    const isShowing = panel.classList.toggle('active');

    if (isShowing) {
        setBenchBtn(btn, true);
        if (window.checkAchievement) window.checkAchievement('benchmarker');
    } else {
        setBenchBtn(btn, false);
    }
}

// Εξαγωγή στο window
window.openGallery = openGallery;
window.animateGalleryClose = animateGalleryClose;
window.openSpecInfo = openSpecInfo;
window.updatePrice = updatePrice;
window.toggleCardFlip = toggleCardFlip;
window.changeGalleryImage = changeGalleryImage;
window.toggleBenchmarksView = toggleBenchmarksView;
window.renderExtras = renderExtras;
window.onStorageChange = onStorageChange;
window.onProConfigChange = onProConfigChange;
window.onPaintChange = onPaintChange;
window.acceptPaintConsent = acceptPaintConsent;
window.declinePaintConsent = declinePaintConsent;
window.openProConfigInfo = openProConfigInfo;