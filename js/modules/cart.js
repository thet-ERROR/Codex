// js/modules/cart.js
import { state } from '../state.js';
import { t } from '../i18n.js';
import { getBreakdown, getActiveImages } from './gallery.js';
import { esc, escUrl, formatPrice, stockState, membersOnlyActive, formatShortDateTime, conditionHTML } from '../utils.js';

function notify(msg) {
    if (window.showToast) window.showToast(msg, 'error'); else alert(msg);
}

// Matches css/components/cart.css's declared width — the dropdown is display:none until .show
// is added, so offsetWidth reads 0 at the point this needs it. Keep the two in sync if that ever
// changes.
const CART_DROPDOWN_WIDTH = 350;

// .nav-bar (holding the cart button) is centered independently of .right-header-group (profile,
// terminal) — the dropdown used to sit at a fixed top-right corner offset, which happened to land
// under THOSE buttons instead of under the one that actually opened it, on every viewport where
// the nav bar isn't exactly as wide as the header is generous with padding. Anchoring to the
// button's own rect fixes that at any width, including on resize while it's open.
function positionCartDropdown(d, btn) {
    const rect = btn.getBoundingClientRect();
    const gap = 10;
    const left = Math.max(10, Math.min(rect.right - CART_DROPDOWN_WIDTH, window.innerWidth - CART_DROPDOWN_WIDTH - 10));

    // Clear the right-hand controls (achievements / terminal / profile) as well as the cart button
    // itself. .nav-bar is position:absolute and centred, so it's out of the header's flex flow —
    // which means as the window narrows it can drift over .right-header-group, taking the cart
    // button (and anything anchored to it) with it. Measuring that group's real bottom instead of
    // trusting the cart button's alone keeps the dropdown below those buttons at any width rather
    // than depending on the two happening to line up.
    const headerGroup = document.querySelector('.right-header-group');
    const groupBottom = headerGroup ? headerGroup.getBoundingClientRect().bottom : 0;

    d.style.top = `${Math.max(rect.bottom, groupBottom) + gap}px`;
    d.style.left = `${left}px`;
    d.style.right = 'auto';
}

// Two cart buttons exist: the nav bar's (desktop/tablet) and the round one beside the profile
// button (phones, where the nav bar's copy is hidden). Whichever is actually on screen is the one to
// anchor to, highlight and point the "added" hint at.
export function visibleCartButton() {
    for (const sel of ['.cart-btn-mobile', '.nav-btn.cart-btn']) {
        const el = document.querySelector(sel);
        if (el && el.offsetParent !== null && el.getBoundingClientRect().width > 0) return el;
    }
    return null;
}

export function toggleCartDropdown() {
    const d = document.getElementById('cart-dropdown');
    const btn = visibleCartButton();
    if (!d || !btn) return;
    hideCartHint();

    // Only worth computing on the way in — closing doesn't need a position, and recomputing then
    // would just be wasted work the instant before the element hides.
    if (!d.classList.contains('show')) positionCartDropdown(d, btn);

    d.classList.toggle('show');
    btn.classList.toggle('active');
}

// Keeps the dropdown glued to the button across a resize (rotating a tablet, a laptop window
// being resized) instead of freezing wherever it was computed when opened. The mobile media query
// in css/responsive/mobile.css still wins on narrow viewports via !important regardless of what
// inline top/left this sets.
window.addEventListener('resize', () => {
    const d = document.getElementById('cart-dropdown');
    const btn = visibleCartButton();
    if (d && btn && d.classList.contains('show')) positionCartDropdown(d, btn);
    hideCartHint(); // a rotation or resize moves the button out from under the arrow
});

export function updateCartUI() {
    const cCount = document.getElementById('cart-count');
    if(cCount) cCount.innerText = state.cart.length;
    // The phone button's badge only appears once there's something in the cart — a permanent "0"
    // on a round icon reads as a notification that never clears.
    const mCount = document.getElementById('cart-count-mobile');
    if (mCount) {
        mCount.innerText = state.cart.length;
        mCount.classList.toggle('hidden', state.cart.length === 0);
    }
    
    const items = document.getElementById('mini-cart-items'); 
    let total = 0; 
    if (state.cart.length === 0) { 
        if(items) items.innerHTML = `<div class="mc-empty"><i class="ph-duotone ph-shopping-cart-simple"></i><span>${esc(t('cartEmpty'))}</span></div>`;
    } else { 
        if(items) items.innerHTML = state.cart.map((item, i) => {
            total += item.priceCents;
            // item.options is the current shape; item.option is the pre-extras string kept so
            // carts already sitting in localStorage still render after this update.
            const optHTML = Array.isArray(item.options) && item.options.length
                ? item.options.map(o => `<div class="mc-opt">+ ${esc(o.label)} <span class="mc-opt-price">+${formatPrice(o.priceCents)}</span></div>`).join('')
                : `<div class="mc-opt">${esc(item.option || t('cartOptStandard'))}</div>`;

            return `<div class="mini-cart-item">
                        <img src="${escUrl(item.img)}" class="mc-img" alt="">
                        <div class="mc-details">
                            <div class="mc-name">${esc(item.name)} ${conditionHTML(item)}</div>
                            ${optHTML}
                            <div class="mc-price">${formatPrice(item.priceCents)}</div>
                        </div>
                        <button type="button" class="mc-remove" onclick="removeFromCart(${i})" aria-label="${esc(t('cartRemove'))}" title="${esc(t('cartRemove'))}"><i class="ph-bold ph-x"></i></button>
                    </div>`;
        }).join('');
    }
    // Coupon: offered only with something in the cart and an unused code on the account
    const usable = activeCoupons();
    const couponBox = document.getElementById('mc-coupon');
    const select = document.getElementById('mc-coupon-select');
    if (state.selectedCoupon && !usable.some(c => c.code === state.selectedCoupon)) state.selectedCoupon = null;
    if (couponBox && select) {
        const show = usable.length > 0 && state.cart.length > 0;
        couponBox.classList.toggle('hidden', !show);
        if (show) {
            select.innerHTML = `<option value="">${esc(t('cartCouponNone'))}</option>` +
                usable.map(c => `<option value="${esc(c.code)}">-${esc(c.percent)}% · ${esc(c.code)}</option>`).join('');
            select.value = state.selectedCoupon || '';
        }
    }
    const { discount, coupon } = couponDiscount(total);
    const discountRow = document.getElementById('mc-discount-row');
    if (discountRow) {
        discountRow.classList.toggle('hidden', !discount);
        if (discount) {
            document.getElementById('mc-discount-label').textContent = t('cartCouponLine', { p: coupon.percent });
            document.getElementById('mc-discount').textContent = '-' + formatPrice(discount);
        }
    }
    const mcTotal = document.getElementById('mc-total');
    if(mcTotal) mcTotal.innerText = formatPrice(total - discount);
}

function activeCoupons() {
    const now = Date.now();
    return (state.coupons || []).filter(c => !c.usedAt && Date.parse(c.expiresAt) > now);
}

// The discount shown in the cart and the checkout. The server works out the real one when the order
// is placed (it checks the code belongs to the account and is unused).
export function cartCouponDiscount(total) { return couponDiscount(total); }
function couponDiscount(total) {
    const coupon = state.selectedCoupon ? activeCoupons().find(c => c.code === state.selectedCoupon) : null;
    if (!coupon || !total) return { discount: 0, coupon: null };
    return { discount: Math.round(total * coupon.percent / 100), coupon };
}

document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'mc-coupon-select') {
        state.selectedCoupon = e.target.value || null;
        updateCartUI();
    }
});

export function addToCart() {
    const pc = state.currentGalleryPC;
    if(!pc || pc.isVoteEvent) return;
    // Toasts instead of alert(): a native dialog on a phone blocks the page and reads like an error
    const st = stockState(pc);
    if (st === 'soon') return notify(t('alertComingSoon'));
    if (st === 'out') return notify(t('alertSoldOut'));
    // Early access on a community drop: members only until the date on the card. The login window
    // can't open over the inspect card (it sits underneath it), so that closes first.
    if (membersOnlyActive(pc) && !(state.isLoggedIn && state.emailVerified)) {
        notify(t(state.isLoggedIn ? 'toastVerifyReminder' : 'membersOnlyAlert', { until: formatShortDateTime(pc.membersOnlyUntil) }));
        if (!state.isLoggedIn) {
            if (window.closeModal) window.closeModal('gallery-overlay');
            if (window.openModal) window.openModal('login-modal');
        }
        return;
    }
    // Can't put three of a PC in the cart when the shop has one. Matched by id; older cart entries
    // saved before ids were stored fall back to the name.
    const pcId = String(pc._id || pc.id || '');
    const inCart = state.cart.filter(item => item.pcId ? item.pcId === pcId : item.name === pc.name).length;
    if (inCart >= (Number(pc.stock) || 0)) return notify(t('alertStockLimit'));

    const { base, lines, total } = getBreakdown();

    state.cart.push({
        pcId,
        // The chosen extras as the server reads them (POST /api/orders prices the order itself). Only
        // what made it into the breakdown, i.e. what this PC actually offers.
        build: {
            storage: lines.some(l => l.key === 'storage') ? state.build.storage : '',
            proConfig: lines.some(l => l.key === 'proConfig'),
            paint: lines.some(l => l.key === 'paint')
        },
        name: pc.name,
        condition: pc.condition || '',           // new / used, shown again in the cart and at checkout
        // getBreakdown() works in cents throughout — see gallery.js
        basePriceCents: base,
        priceCents: total,
        options: lines.map(l => ({ label: l.label, priceCents: l.price })),
        // build.paint only ever goes true through the consent modal's Accept button, so this
        // doubles as "the personalisation terms were accepted" for the order message.
        paintAck: !!state.build.paint,
        // The painted photo when paint is on, so the cart shows what was actually ordered
        img: getActiveImages(pc)[0] || ''
    });

    localStorage.setItem('codex_cart', JSON.stringify(state.cart));
    updateCartUI();

    // Κλήση σε global functions (που υπάρχουν ήδη στο window)
    if(window.closeModal) window.closeModal('gallery-overlay');
    // Replaces what used to happen here: the dropdown flashed open for 2s (unpositioned, so on
    // desktop it appeared at the fallback corner) plus a toast at the bottom. Neither told a first-
    // time visitor where the cart actually is — the hint points at it.
    showCartHint();
    if(window.checkAchievement) window.checkAchievement('first_loot');
}

// --- "ADDED" HINT ---
// A bubble with an arrow pointing at the cart button. Nice on desktop; on phones it's the difference
// between a visitor finding the cart and not. Created on first use rather than living in index.html.
const HINT_MS = 4000;
let hintTimer = null;
let hintShownAt = 0;

function hintElement() {
    let el = document.getElementById('cart-hint');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'cart-hint';
    el.className = 'cart-hint';
    el.setAttribute('role', 'status');
    el.innerHTML = `<div class="cart-hint-arrow"></div>
        <div class="cart-hint-title"><i class="ph-bold ph-check-circle"></i> <span class="cart-hint-title-text"></span></div>
        <div class="cart-hint-text"></div>`;
    // Tapping the hint opens the cart it's pointing at
    el.addEventListener('click', () => toggleCartDropdown());
    document.body.appendChild(el);
    return el;
}

export function hideCartHint() {
    clearTimeout(hintTimer);
    const el = document.getElementById('cart-hint');
    if (el) el.classList.remove('show');
}

function placeCartHint(btn) {
    const el = hintElement();
    // Re-read every time so a language switch since the last add is respected
    el.querySelector('.cart-hint-title-text').textContent = t('cartHintTitle');
    el.querySelector('.cart-hint-text').textContent = t('cartHintText');

    const r = btn.getBoundingClientRect();
    const w = el.offsetWidth; // measurable: hidden with opacity, not display:none
    const centre = r.left + r.width / 2;
    const left = Math.max(10, Math.min(centre - w / 2, window.innerWidth - w - 10));
    el.style.top = `${r.bottom + 14}px`;
    el.style.left = `${left}px`;
    // The arrow tracks the button even when the bubble had to be clamped to a screen edge
    el.querySelector('.cart-hint-arrow').style.left = `${centre - left - 8}px`;

    el.classList.add('show');
    hintShownAt = Date.now();
    clearTimeout(hintTimer);
    hintTimer = setTimeout(hideCartHint, HINT_MS);
}

function showCartHint() {
    const btn = visibleCartButton();
    if (!btn) {
        if (window.showToast) window.showToast(t('cartHintTitle'), 'normal');
        return;
    }
    // On phones the header scrolls with the page, so after browsing down to a card the cart
    // button can be above the screen — bring it back into view before pointing at it.
    const r = btn.getBoundingClientRect();
    const offscreen = r.top < 0 || r.bottom > window.innerHeight;
    if (offscreen) btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => placeCartHint(btn), offscreen ? 450 : 0);
}

// Scrolling away means the arrow no longer points at anything. The grace period ignores the
// scroll this file just started itself.
window.addEventListener('scroll', () => {
    if (Date.now() - hintShownAt > 500) hideCartHint();
}, { passive: true });

export function removeFromCart(i) {
    state.cart.splice(i, 1); 
    localStorage.setItem('codex_cart', JSON.stringify(state.cart)); 
    updateCartUI(); 
    if(window.playClick) window.playClick();
}

// Checkout is the order form (js/modules/checkout.js): the order is saved and its stock held on the
// server, and WhatsApp comes after, from the confirmation, carrying the order number.
export function handleCheckout() {
    if(state.cart.length === 0) return notify(t('alertCartEmpty'));
    if (window.openCheckout) window.openCheckout();
}

// Εξαγωγή στο global scope για να δουλεύουν τα onclick στο index.html
window.toggleCartDropdown = toggleCartDropdown;
window.updateCartUI = updateCartUI;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.handleCheckout = handleCheckout;