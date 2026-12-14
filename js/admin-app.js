    // Loaded as an ES module (see admin.html) so it can share js/utils.js with the storefront
    // instead of keeping a second copy of the escaping helpers. A module's top-level functions are
    // NOT global, which is why every control below is wired with addEventListener rather than an
    // inline onclick — that is also what lets /admin.html run under a CSP with no 'unsafe-inline'.
    import { esc, escUrl } from './utils.js';
    import { initOrders } from './admin-orders.js';
    import { initSecurity } from './admin-security.js';

    // ⚠️ ΒΑΛΕ ΤΗΝ IP ΣΟΥ ΕΔΩ (π.χ. 'http://192.168.1.15:5000/api') ΓΙΑ ΚΙΝΗΤΟ Ή ΑΦΗΣΕ LOCALHOST
    const API = 'https://codex-backend-9kij.onrender.com/api';

    let TOKEN = null, inventory = [], editId = null;
    let currentFPS = [], currentReviews = [], currentVoteFPS = [];
    // Two-factor sign-in: the password step's challenge, traded for a session with the code
    let CHALLENGE = null, useRecovery = false;

    function enterDashboard(token) {
        // Holds a short-lived scoped token, never the password itself — it used to keep the admin
        // password in memory and resend it on every single request.
        TOKEN = token;
        CHALLENGE = null;
        document.getElementById('admin-pass').value = '';
        document.getElementById('admin-code').value = '';
        document.getElementById('admin-recovery').value = '';
        document.getElementById('login-ui').style.display='none';
        document.getElementById('dashboard-ui').style.display='grid';
        loadInv(); loadVote(); loadTickets(); loadEmails(); loadUserCount(); loadMaintenance(); loadUsers();
        initOrders({ API, getToken: () => TOKEN, onAuthError: handleAuthError });
        // Turning two-factor sign-in on or off ends every session, this one gets a new token
        initSecurity({ API, getToken: () => TOKEN, setToken: (t) => { TOKEN = t; }, onAuthError: handleAuthError });
    }

    async function tryLogin() {
        const p = document.getElementById('admin-pass').value;
        try {
            const res = await fetch(`${API}/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({password:p}) });
            const d = await res.json();
            if (d.success && d.token) {
                enterDashboard(d.token);
            } else if (d.success && d.twoFactorRequired) {
                CHALLENGE = d.challenge;
                document.getElementById('login-step-pass').classList.add('hidden');
                document.getElementById('login-step-2fa').classList.remove('hidden');
                document.getElementById('admin-code').focus();
            } else {
                alert(d.error || 'WRONG PASSWORD');
            }
        } catch(e) {
            console.error("Admin login failed:", e);
            alert('NETWORK ERROR');
        }
    }

    // The code from the app, or a recovery code when the phone isn't at hand
    async function tryLogin2fa() {
        const body = useRecovery
            ? { challenge: CHALLENGE, recoveryCode: document.getElementById('admin-recovery').value }
            : { challenge: CHALLENGE, code: document.getElementById('admin-code').value.replace(/\s/g, '') };
        try {
            const res = await fetch(`${API}/login/2fa`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
            const d = await res.json();
            if (d.success && d.token) {
                if (d.usedRecovery) alert(`Μπήκες με κωδικό ανάκτησης. Σου μένουν ${d.recoveryCodesLeft}.` + (d.recoveryCodesLeft <= 3 ? '\nΒγάλε νέους από το «Ασφάλεια σύνδεσης».' : ''));
                enterDashboard(d.token);
                return;
            }
            // The 5-minute challenge ran out (or was used up): back to the password
            if (d.code === 'CHALLENGE_EXPIRED') {
                CHALLENGE = null;
                document.getElementById('login-step-2fa').classList.add('hidden');
                document.getElementById('login-step-pass').classList.remove('hidden');
            }
            alert(d.error || 'WRONG CODE');
        } catch(e) {
            console.error("Admin 2FA login failed:", e);
            alert('NETWORK ERROR');
        }
    }

    function toggleRecovery() {
        useRecovery = !useRecovery;
        document.getElementById('admin-code').classList.toggle('hidden', useRecovery);
        document.getElementById('admin-recovery').classList.toggle('hidden', !useRecovery);
        document.getElementById('login-2fa-hint').textContent = useRecovery ? 'Ένας από τους κωδικούς ανάκτησης που φύλαξες' : 'Κωδικός από το Google Authenticator';
        document.getElementById('login-recovery-toggle').textContent = useRecovery ? 'Πίσω στον κωδικό της εφαρμογής' : 'Δεν έχω το κινητό: κωδικός ανάκτησης';
        document.getElementById(useRecovery ? 'admin-recovery' : 'admin-code').focus();
    }

    // The admin token expires after 8h — say so plainly instead of letting panels silently blank
    function handleAuthError(res) {
        if (res.status === 401 || res.status === 403) {
            alert('Η διαχειριστική συνεδρία έληξε. Κάνε ξανά login.');
            location.reload();
            return true;
        }
        return false;
    }

    // --- LOAD DATA ---
    async function loadInv() {
        const res = await fetch(`${API}/drops`, { headers:{'Authorization':`Bearer ${TOKEN}`} });
        if (handleAuthError(res)) return;
        inventory = await res.json();

        // 1. Fill Inventory List
        document.getElementById('inventory-list').innerHTML = inventory.map(pc => {
            let statusColor = pc.status === 'available' ? '#ccff00' : pc.status === 'coming' ? '#ffaa00' : '#ff3333';
            let statusText = pc.status === 'coming' ? 'COMING SOON' : pc.status === 'available' ? 'LIVE' : 'SOLD OUT';

            return `
            <div class="item">
                <img src="${escUrl((pc.images || [])[0])}" alt="">
                <div class="item-info">
                    <div style="font-weight:bold; color:#fff;">${esc(pc.name)}</div>
                    <div style="font-size:0.8rem; color:#888;">
                        ${esc(pc.category).toUpperCase()} |
                        <span style="color:${statusColor}; font-weight:bold;">${statusText}</span> |
                        Stock: ${esc(pc.stock)}
                    </div>
                    ${pc.condition ? '' : '<div class="cond-missing">⚠ Χωρίς κατάσταση (καινούργιο / μεταχειρισμένο)</div>'}
                    ${(() => { const h = pc.highlights || {}, el = (h.el || []).length, en = (h.en || []).length; return el && en ? '' : `<div class="hl-missing">⚠ ${!el && !en ? 'Χωρίς δυνατά σημεία' : `Χωρίς δυνατά σημεία στα ${!el ? 'ελληνικά' : 'αγγλικά'}`}</div>`; })()}
                </div>
                <div class="item-actions">
                    <button class="btn-sm edit-btn" data-action="edit" data-id="${esc(pc._id)}">EDIT</button>
                    <button class="btn-sm del-btn" data-action="del" data-id="${esc(pc._id)}">DEL</button>
                </div>
            </div>`;
        }).join('');

        // 2. Fill Dropdown for Codes
        document.getElementById('sold-pc-select').innerHTML = inventory.map(pc => `<option value="${esc(pc._id)}">${esc(pc.name)}</option>`).join('');
    }

    async function loadUserCount() {
        try {
            const res = await fetch(`${API}/users/count`, { headers:{'Authorization':`Bearer ${TOKEN}`} });
            const data = await res.json();
            document.getElementById('user-count').innerText = data.count;
        } catch(e) { console.log("User count error", e); }
    }

    // --- AGENT ACCOUNTS (users) ---
    let allUsers = [];

    async function loadUsers() {
        try {
            const res = await fetch(`${API}/users`, { headers:{'Authorization':`Bearer ${TOKEN}`} });
            if (handleAuthError(res)) return;
            allUsers = await res.json();
            renderUserList();
        } catch(e) { console.log("Load users error", e); }
    }

    function renderUserList() {
        const q = (document.getElementById('user-search')?.value || '').trim().toLowerCase();
        const filtered = q
            ? allUsers.filter(u => u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
            : allUsers;

        const list = document.getElementById('users-list');
        if (!list) return;
        if (filtered.length === 0) {
            list.innerHTML = `<div style="color:#9a9a9a; text-align:center; padding:15px; font-size:0.85rem;">${allUsers.length === 0 ? 'NO AGENTS YET' : 'NO MATCHES'}</div>`;
            return;
        }

        // u.email is attacker-chosen: /api/register is public, and the address only has to look
        // like one and sit on a domain with MX records — "<svg/onload=…>@gmail.com" satisfies both.
        // The username is safe by construction (the API pins it to [a-zA-Z0-9_.-]) but is escaped
        // anyway, so nobody has to remember which of the two was the dangerous one.
        list.innerHTML = filtered.map(u => {
            const verified = !!u.emailVerified;
            const joined = u.joined ? new Date(u.joined).toLocaleDateString() : '?';
            // Set by a stranger clicking "wasn't you?" on the verification email — someone
            // registered with this person's real address without their consent. Flagged here so
            // the admin can delete the fake account and free the email for the real owner; there
            // is no other resolution path since the address stays unique-locked until then.
            const locked = u.securityLockedUntil && new Date(u.securityLockedUntil) > new Date();
            const lockBadge = locked
                ? `<span style="color:#ff3333; font-weight:bold;"> 🔒 REPORTED — locked until ${esc(new Date(u.securityLockedUntil).toLocaleString())}</span>`
                : '';
            return `<div class="ticket">
                <div>
                    <span class="t-code">${esc(u.username)}</span>
                    <span style="float:right; color:${verified ? '#ccff00' : 'orange'};">${verified ? 'VERIFIED' : 'UNVERIFIED'}</span>
                </div>
                <div style="color:#888;">${esc(u.email)}</div>
                <div style="color:#555; font-size:0.7rem; margin-top:2px;">Joined ${esc(joined)} · ${(u.wishlist||[]).length} wishlist · ${(u.achievements||[]).length} achievements${lockBadge}</div>
                <button class="btn-sm del-btn" style="width:100%; margin-top:6px;" data-action="delete-user" data-id="${esc(u._id)}" data-username="${esc(u.username)}">DELETE</button>
            </div>`;
        }).join('');
    }

    async function deleteUser(id, username) {
        if (!confirm(`Delete agent "${username}"? Frees up their username/email for re-registration. Cannot be undone.`)) return;
        try {
            const res = await fetch(`${API}/users/${id}`, { method:'DELETE', headers:{'Authorization':`Bearer ${TOKEN}`} });
            if (handleAuthError(res)) return;
            if (res.ok) { await loadUsers(); loadUserCount(); }
            else alert('DELETE FAILED');
        } catch(e) { alert('NETWORK ERROR'); }
    }

    // --- FORM LOGIC ---
    function addFPS() {
        const g=document.getElementById('fps-game').value, s=document.getElementById('fps-score').value;
        if(s) { currentFPS.push({game:g, score:s}); renderTags(); }
    }
    // On an EXISTING PC, reviews go straight to the API one at a time — the save button no longer
    // sends them (it used to send the whole stale array and wipe any customer review posted while
    // the form was open). On a PC not created yet there's nothing to call, so they're held locally
    // and go out with the create request.
    async function addReview() {
        const u = document.getElementById('rev-user').value.trim();
        const t = document.getElementById('rev-text').value.trim();
        const r = parseInt(document.getElementById('rev-rating').value) || 5;
        if (!u || !t) return;
        if (!editId) { currentReviews.push({ user: u, text: t, rating: r, date: new Date() }); renderTags(); return; }
        try {
            const res = await fetch(`${API}/drops/${editId}/reviews`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${TOKEN}` },
                body: JSON.stringify({ user: u, text: t, rating: r })
            });
            if (handleAuthError(res)) return;
            const d = await res.json();
            if (!res.ok) return alert(d.error || 'ERROR ADDING REVIEW');
            currentReviews = d.reviews; renderTags();
            // Keep the cached inventory in step, or re-opening EDIT before the next reload shows the old list
            const cached = inventory.find(p => p._id === editId);
            if (cached) cached.reviews = d.reviews;
        } catch (e) { alert('NETWORK ERROR'); }
    }

    async function removeReview(i) {
        const review = currentReviews[i];
        if (!review) return;
        if (!editId || !review._id) { currentReviews.splice(i, 1); renderTags(); return; }
        if (!confirm(`Delete review by "${review.user}"?`)) return;
        try {
            const res = await fetch(`${API}/drops/${editId}/reviews/${review._id}`, {
                method: 'DELETE', headers: { 'Authorization': `Bearer ${TOKEN}` }
            });
            if (handleAuthError(res)) return;
            const d = await res.json();
            if (!res.ok) return alert(d.error || 'ERROR REMOVING REVIEW');
            currentReviews = d.reviews; renderTags();
            // Keep the cached inventory in step, or re-opening EDIT before the next reload shows the old list
            const cached = inventory.find(p => p._id === editId);
            if (cached) cached.reviews = d.reviews;
        } catch (e) { alert('NETWORK ERROR'); }
    }
    // currentReviews is loaded straight from the PC being edited, so r.user is whatever a customer
    // typed when redeeming a mission code — the same untrusted text the storefront escapes.
    function renderTags() {
        document.getElementById('fps-area').innerHTML = currentFPS.map((f,i) => `<div class="tag">${esc(f.game)}:${esc(f.score)} <span class="tag-x" data-list="fps" data-index="${i}">x</span></div>`).join('');
        document.getElementById('review-area').innerHTML = currentReviews.map((r,i) => `<div class="tag" style="border-color:#b026ff;">${esc(r.user)} <span class="tag-x" data-list="review" data-index="${i}">x</span></div>`).join('');
    }

    // --- EXTRAS HELPERS ---
    const $ = id => document.getElementById(id);

    // --- PRICE FIELDS ---
    // The API stores integer cents (priceCents); the admin types euros. A comma is accepted as the
    // decimal separator because that's what a Greek keyboard produces ("449,99").
    // Returns undefined for an empty box and NaN for something that isn't a price.
    function inputToCents(value) {
        const s = String(value ?? '').trim().replace(/\s|€/g, '').replace(',', '.');
        if (!s) return undefined;
        const n = Number(s);
        return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : NaN;
    }
    // Falls back to the legacy free-text price for anything the backend hasn't backfilled yet.
    function centsToInput(cents, legacy) {
        if (Number.isFinite(cents)) return (cents / 100).toFixed(2).replace(/\.00$/, '').replace('.', ',');
        return legacy || '';
    }

    // <input type="datetime-local"> has no timezone of its own — "2024-01-01T10:00" is read/written
    // as the BROWSER's local time. Sending that raw string to the backend meant Mongoose re-parsed
    // it with `new Date(...)` on the server (Render runs in UTC), silently shifting every vote
    // window by the admin's UTC offset (+2/+3h for Greece) — this is why the vote timer/button
    // could look locked or expired at times that felt wrong. Converting through toISOString() here
    // pins the moment to a real instant before it ever leaves the browser.
    function localInputToISO(value) {
        if (!value) return null;
        const d = new Date(value);
        return isNaN(d) ? null : d.toISOString();
    }
    function isoToLocalInput(iso) {
        if (!iso) return '';
        const d = new Date(iso);
        if (isNaN(d)) return '';
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    // Preset dropdown just fills the fields — you can always type your own colour over it.
    function applyPaintPreset(value) {
        if (!value) return;
        const [en, el, hex] = value.split('|');
        $('opt-paint-name').value = en;
        $('opt-paint-nameEl').value = el;
        $('opt-paint-hex').value = hex;
        if ($('opt-paint-enabled')) $('opt-paint-enabled').checked = true;
    }

    function fillOptions(pc) {
        const o = pc.options || {};
        const st = o.storage || {}, paint = o.paint || {};
        $('opt-storage-enabled').checked = st.enabled !== false;
        $('opt-storage-hdd').value = st.hdd ?? 50;
        $('opt-storage-ssd').value = st.ssd ?? 80;
        $('opt-proconfig-enabled').checked = !!(o.proConfig && o.proConfig.enabled);
        $('opt-paint-enabled').checked = !!paint.enabled;
        $('opt-paint-name').value = paint.colorName || '';
        $('opt-paint-nameEl').value = paint.colorNameEl || '';
        $('opt-paint-hex').value = paint.colorHex || '#1a1a1a';
        $('opt-paint-price').value = paint.price ?? 40;
        $('opt-paint-lead').value = paint.leadTimeHours ?? 48;
        $('opt-paint-images').value = (paint.images || []).join('\n');
        $('opt-paint-preset').value = '';
    }

    function resetOptions() {
        $('opt-storage-enabled').checked = true;
        $('opt-storage-hdd').value = 50;
        $('opt-storage-ssd').value = 80;
        $('opt-proconfig-enabled').checked = false;
        $('opt-paint-enabled').checked = false;
        $('opt-paint-hex').value = '#1a1a1a';
        $('opt-paint-price').value = 40;
        $('opt-paint-lead').value = 48;
        $('opt-paint-preset').value = '';
    }

    function collectOptions() {
        return {
            storage: {
                enabled: $('opt-storage-enabled').checked,
                hdd: parseInt($('opt-storage-hdd').value) || 0,
                ssd: parseInt($('opt-storage-ssd').value) || 0
            },
            proConfig: { enabled: $('opt-proconfig-enabled').checked },
            paint: {
                enabled: $('opt-paint-enabled').checked,
                colorName: $('opt-paint-name').value.trim(),
                colorNameEl: $('opt-paint-nameEl').value.trim(),
                colorHex: $('opt-paint-hex').value,
                price: parseInt($('opt-paint-price').value) || 0,
                leadTimeHours: parseInt($('opt-paint-lead').value) || 48,
                images: $('opt-paint-images').value.split('\n').map(s => s.trim()).filter(Boolean)
            }
        };
    }

    function edit(id) {
        const pc = inventory.find(i=>i._id===id); if(!pc) return;
        fillOptions(pc);
       ['name','stock','description','lore','loreEl','multitasking','status','category','condition'].forEach(k => {
    if(document.getElementById(k)) document.getElementById(k).value = pc[k]||'';
});
        $('price').value = centsToInput(pc.priceCents, pc.price);
        ['cpu','gpu','ram','ssd','mobo','psu','case'].forEach(k => document.getElementById(k).value = pc.specs[k]||'');
        $('highlightsEl').value = (pc.highlights?.el || []).join('\n');
        $('highlightsEn').value = (pc.highlights?.en || []).join('\n');
        $('benchCpu').value = pc.benchScores?.cpu ?? '';
        $('benchGpu').value = pc.benchScores?.gpu ?? '';
        ['cpu','gpu','ram','ssd','mobo','psu','case'].forEach(k => {
            const el = document.getElementById('specInfo-' + k);
            if (el) el.value = (pc.specDetails && pc.specDetails[k]) || '';
        });


        // All photos, one URL per line (the first is the card's cover)
        document.getElementById('imageUrl').value = (pc.images || []).join('\n');

        currentFPS = pc.fps || []; currentReviews = pc.reviews || []; renderTags();
        editId = id;
        document.getElementById('submit-btn').innerText = "UPDATE SYSTEM";
        document.getElementById('cancel-btn').style.display = 'block';
    }

    function resetForm() {
        editId=null; currentFPS=[]; currentReviews=[]; renderTags();
        // Scoped to the PC form — the unscoped version also wiped the vote form, the maintenance
        // message and the global settings box every time a build was saved.
        document.querySelectorAll('.col-left input, .col-left textarea').forEach(i=>i.value='');
        resetOptions(); // checkboxes/colour/number defaults the blanket .value='' above can't restore
        document.getElementById('stock').value='1';
        $('condition').value = '';               // chosen afresh for every PC, never carried over
        document.getElementById('submit-btn').innerText = "UPLOAD SYSTEM";
        document.getElementById('cancel-btn').style.display = 'none';
    }

    async function handleFormSubmit() {
        // One link per line; blank lines ignored
        const imgInput = document.getElementById('imageUrl').value.trim();
        const imgs = imgInput.split(/[\r\n]+/).map(s => s.trim()).filter(Boolean);

        // Strong points: one per line, blank lines dropped; the API refuses more than 3 or over 90 characters,
        // so the same limits are checked here first, with a message that says which one
        const lines = (id) => $(id).value.split(/[\r\n]+/).map(l => l.trim()).filter(Boolean);
        const highlights = { el: lines('highlightsEl'), en: lines('highlightsEn') };
        for (const [lang, list] of Object.entries(highlights)) {
            if (list.length > 3) return alert(`ΔΥΝΑΤΑ ΣΗΜΕΙΑ (${lang.toUpperCase()}): έως 3 γραμμές — έχεις ${list.length}.`);
            const long = list.find(l => l.length > 90);
            if (long) return alert(`ΔΥΝΑΤΑ ΣΗΜΕΙΑ (${lang.toUpperCase()}): έως 90 χαρακτήρες η γραμμή — «${long.slice(0, 40)}…» έχει ${long.length}.`);
            if (list.some(l => /[<>]/.test(l))) return alert(`ΔΥΝΑΤΑ ΣΗΜΕΙΑ (${lang.toUpperCase()}): χωρίς < ή >.`);
        }

        const priceCents = inputToCents($('price').value);
        if (priceCents === undefined || Number.isNaN(priceCents)) {
            return alert("ΤΙΜΗ: βάλε έγκυρο ποσό σε ευρώ (π.χ. 449 ή 449,99).");
        }

// The customer must read it, so it is never left to chance
        if (!$('condition').value) return alert("ΚΑΤΑΣΤΑΣΗ PC: διάλεξε Καινούργιο ή Μεταχειρισμένο.");

const data = {
            name: document.getElementById('name').value,
            priceCents,
            stock: document.getElementById('stock').value,
            category: document.getElementById('category').value,
            status: document.getElementById('status').value,
            condition: document.getElementById('condition').value,
            description: document.getElementById('description').value,
            lore: document.getElementById('lore') ? document.getElementById('lore').value : "", // Προσθήκη Lore
            loreEl: document.getElementById('loreEl') ? document.getElementById('loreEl').value : "",
            multitasking: document.getElementById('multitasking').value,
            highlights,
            images: imgs,
            specs: {
                cpu:document.getElementById('cpu').value,
                gpu:document.getElementById('gpu').value,
                ram:document.getElementById('ram').value,
                ssd:document.getElementById('ssd').value,
                mobo:document.getElementById('mobo').value,
                psu:document.getElementById('psu').value,
                case:document.getElementById('case').value
            },
            specDetails: {
                cpu: document.getElementById('specInfo-cpu').value,
                gpu: document.getElementById('specInfo-gpu').value,
                ram: document.getElementById('specInfo-ram').value,
                ssd: document.getElementById('specInfo-ssd').value,
                mobo: document.getElementById('specInfo-mobo').value,
                psu: document.getElementById('specInfo-psu').value,
                case: document.getElementById('specInfo-case').value
            },
            fps: currentFPS,
            // Empty = no score (null, so an update also clears one that was set before)
            benchScores: {
                cpu: $('benchCpu').value === '' ? null : Math.max(0, Math.round(Number($('benchCpu').value))),
                gpu: $('benchGpu').value === '' ? null : Math.max(0, Math.round(Number($('benchGpu').value)))
            },
            options: collectOptions()
        };
        // Only on create. On update the API ignores `reviews` anyway (see PUT /api/drops/:id) —
        // omitting it here just makes that explicit.
        if (!editId) data.reviews = currentReviews;

        // A paint option with no colour name renders as a nameless toggle on the storefront
        if (data.options.paint.enabled && !data.options.paint.colorName && !data.options.paint.colorNameEl) {
            return alert("CUSTOM ΒΑΦΗ: συμπλήρωσε όνομα χρώματος (ή διάλεξε έτοιμο) πριν την αποθήκευση.");
        }

        const url = editId ? `${API}/drops/${editId}` : `${API}/drops`;
        const method = editId ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, { method: method, headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${TOKEN}`}, body:JSON.stringify(data) });
            if(res.ok) {
                alert("SYSTEM SAVED!");
                resetForm(); loadInv();
            } else {
                const why = await res.json().catch(() => null);
                alert("ERROR SAVING SYSTEM" + (why && why.error ? "\n" + why.error : ""));
            }
        } catch(e) {
            console.error(e);
            alert("NETWORK ERROR");
        }
    }

    async function del(id) { if(confirm('Delete?')) { await fetch(`${API}/drops/${id}`, {method:'DELETE', headers:{'Authorization':`Bearer ${TOKEN}`}}); loadInv(); } }

    // --- TOOLS ---
    function addVoteFPS() {
        const g = $('v-fps-game').value, s = $('v-fps-score').value;
        if (s) { currentVoteFPS.push({ game: g, score: s }); renderVoteFPS(); }
    }
    function renderVoteFPS() {
        $('v-fps-area').innerHTML = currentVoteFPS.map((f, i) =>
            `<div class="tag">${esc(f.game)}:${esc(f.score)} <span class="tag-x" data-list="vote-fps" data-index="${i}">x</span></div>`
        ).join('');
    }

    // Clears the VOTE tab. A PC the event already turned into stays in LIVE DROPS (it's a normal PC
    // now — edit or delete it from the list like any other).
    async function endVote() {
        if (!confirm('Να αφαιρεθεί το event από το Vote tab; Οι ψήφοι του χάνονται. Αν έχει ήδη γίνει PC στα Live Drops, αυτό μένει.')) return;
        try {
            const res = await fetch(`${API}/vote-event`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${TOKEN}` } });
            if (!res.ok) throw new Error(res.status);
            alert('Το event αφαιρέθηκε.');
            loadVote(); loadInv();
        } catch (e) { alert('Η αφαίρεση απέτυχε.'); }
    }

    // Wheel coupons — look up whose a code is and whether it's still good; redeem marks it used
    // (atomic on the server, so the same code can't be honoured twice)
    async function checkCoupon(redeem) {
        const code = $('coupon-code').value.trim().toUpperCase();
        const out = $('coupon-result');
        if (!code) { out.textContent = 'Γράψε πρώτα έναν κωδικό.'; return; }
        if (redeem && !confirm(`Εξαργύρωση του ${code}; Δεν θα μπορεί να ξαναχρησιμοποιηθεί.`)) return;
        try {
            const url = `${API}/admin/coupons/${encodeURIComponent(code)}` + (redeem ? '/redeem' : '');
            const res = await fetch(url, { method: redeem ? 'POST' : 'GET', headers: { 'Authorization': `Bearer ${TOKEN}` } });
            const d = await res.json().catch(() => ({}));
            if (!res.ok) { out.style.color = '#ff3333'; out.textContent = redeem ? '❌ Δεν εξαργυρώθηκε: δεν υπάρχει, έχει ήδη χρησιμοποιηθεί ή έληξε.' : '❌ Δεν βρέθηκε τέτοιος κωδικός.'; return; }
            if (redeem) { out.style.color = '#ccff00'; out.textContent = `✅ Εξαργυρώθηκε — ${d.code} (${d.username})`; return; }
            const fmt = v => v ? new Date(v).toLocaleString('el-GR') : '—';
            const state = d.usedAt ? `⛔ ΧΡΗΣΙΜΟΠΟΙΗΘΗΚΕ ${fmt(d.usedAt)}` : d.expired ? '⛔ ΕΛΗΞΕ' : '✅ ΕΓΚΥΡΟ';
            out.style.color = d.usedAt || d.expired ? '#ff9a5c' : '#ccff00';
            out.textContent = `${state}\n-${d.percent}% · ${d.username} (${d.email})\nΕκδόθηκε ${fmt(d.issuedAt)} · Λήγει ${fmt(d.expiresAt)}`;
        } catch (e) { out.style.color = '#ff3333'; out.textContent = 'Σφάλμα σύνδεσης.'; }
    }

    async function loadVote() {
        try {
            const res=await fetch(`${API}/vote-event`, { headers:{'Authorization':`Bearer ${TOKEN}`} }); const v=await res.json();
            // How the current event stands — after an unlock or expiry it stays on the VOTE tab
            // (pointing at its new LIVE DROPS PC) until it's removed or replaced
            const phaseText = { open: '🟢 Ανοιχτή ψηφοφορία', upcoming: '🕒 Δεν άνοιξε ακόμα', unlocked: '🔓 Ξεκλειδώθηκε — είναι στα Live Drops', closed: '⏹ Έληξε — μπήκε στα Live Drops' };
            $('v-status-line').textContent = v.title ? `${phaseText[v.phase] || ''} · ${v.currentVotes || 0}/${v.targetVotes || 0} ψήφοι` : 'Κανένα event αυτή τη στιγμή.';
            if(v.title) {
                document.getElementById('v-title').value=v.title;
                document.getElementById('v-price').value = centsToInput(v.priceCents, v.price);
                document.getElementById('v-target').value=v.targetVotes;
                document.getElementById('v-days').value=v.durationDays;
                document.getElementById('v-imageUrl').value = v.image || '';
                document.getElementById('v-start').value = isoToLocalInput(v.startDate);
                $('v-description').value = v.description || '';
                $('v-lore').value = v.lore || '';
                $('v-loreEl').value = v.loreEl || '';
                $('v-multitasking').value = v.multitasking || 0;
                currentVoteFPS = v.fps || [];
                renderVoteFPS();
                const specs = v.specs || {};
                ['cpu','gpu','ram','ssd','mobo','psu','case'].forEach(k => {
                    const el = document.getElementById('v-' + k);
                    if (el) el.value = specs[k] || '';
                });
            }
        } catch(e) {}
    }

    async function uploadVote() {
        // Παίρνουμε το Link απευθείας από το Text Box για το Vote Event!
        const imgInput = document.getElementById('v-imageUrl').value.trim();
        const startISO = localInputToISO(document.getElementById('v-start').value);
        // Optional on a vote drop — it's an estimate, and an empty box stays "TBD" on the card
        const votePriceCents = inputToCents($('v-price').value);
        if (Number.isNaN(votePriceCents)) return alert("ΤΙΜΗ: βάλε έγκυρο ποσό σε ευρώ ή άφησέ το κενό.");
        if (!startISO) return alert("Βάλε ημερομηνία/ώρα έναρξης — χωρίς αυτήν το countdown δεν ξεκινάει ποτέ.");

        // The API replaces the event wholesale, which now also clears the one-vote-per-account
        // ledger. Worth an explicit yes before wiping real votes over a typo fix.
        if (!confirm("Η αποθήκευση ΑΝΤΙΚΑΘΙΣΤΑ το τρέχον event και ΜΗΔΕΝΙΖΕΙ όλες τις ψήφους. Συνέχεια;")) return;

        const data = {
            title: document.getElementById('v-title').value,
            priceCents: votePriceCents,
            image: imgInput,
            targetVotes: document.getElementById('v-target').value,
            startDate: startISO,
            durationDays: document.getElementById('v-days').value,
            description: $('v-description').value,
            lore: $('v-lore').value,
            loreEl: $('v-loreEl').value,
            multitasking: parseInt($('v-multitasking').value) || 0,
            fps: currentVoteFPS,
            specs: {
                cpu: document.getElementById('v-cpu').value,
                gpu: document.getElementById('v-gpu').value,
                ram: document.getElementById('v-ram').value,
                ssd: document.getElementById('v-ssd').value,
                mobo: document.getElementById('v-mobo').value,
                psu: document.getElementById('v-psu').value,
                case: document.getElementById('v-case').value
            }
        };
        await fetch(`${API}/vote-event`, { method: 'POST', headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${TOKEN}`}, body:JSON.stringify(data) }); alert('VOTE LIVE');
    }

    async function loadTickets() {
        const res = await fetch(`${API}/tickets`, { headers:{'Authorization':`Bearer ${TOKEN}`} }); const tickets = await res.json();
        document.getElementById('tickets-list').innerHTML = tickets.map(t => {
            let action = t.status==='pending' ? `<button data-action="activate-code" data-id="${esc(t._id)}" class="btn-sm btn-cyan" style="width:100%; margin-top:5px;">DELIVER</button>` : '';
            return `<div class="ticket"><div><span class="t-code">${esc(t.code)}</span> <span style="float:right; color:${t.status==='active'?'#ccff00':'orange'}">${esc(t.status)}</span></div><div style="color:#888;">${esc(t.pcName)}</div>${action}</div>`;
        }).join('');
    }
    async function generateCode() {
        const pcId = document.getElementById('sold-pc-select').value; const pc = inventory.find(p => p._id === pcId);
        await fetch(`${API}/generate-code`, { method: 'POST', headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${TOKEN}`}, body:JSON.stringify({ pcId: pc._id, pcName: pc.name }) }); loadTickets();
    }
    async function activateCode(id) { if(confirm("Confirm?")) { await fetch(`${API}/activate-ticket/${id}`, { method: 'POST', headers:{'Authorization':`Bearer ${TOKEN}`} }); loadTickets(); } }

    // e.email is the sharpest input on the whole panel: /api/newsletter is public and requires no
    // account at all, so this list is the one place a complete stranger can put text of their
    // choosing in front of an authenticated admin.
    async function loadEmails() {
        const res = await fetch(`${API}/newsletter`, { headers:{'Authorization':`Bearer ${TOKEN}`} }); const emails = await res.json();
        document.getElementById('email-list').innerHTML = emails.map(e => `<div style="border-bottom:1px solid #222; padding:5px;">${esc(e.email)} <span style="float:right; font-size:0.7rem;">${esc(new Date(e.date).toLocaleDateString())}</span></div>`).join('');
    }

    // --- MAINTENANCE KILL SWITCH ---
    async function loadMaintenance() {
        try {
            const res = await fetch(`${API}/site-config`, { headers:{'Authorization':`Bearer ${TOKEN}`} });
            const config = await res.json();
            document.getElementById('maint-toggle').checked = !!config.maintenanceMode;
            document.getElementById('maint-message').value = config.maintenanceMessage || '';
            document.getElementById('proconfig-price').value = config.proConfigPrice ?? 30;
            // Lives on SiteConfig rather than per-vote-event so it survives uploadVote() replacing
            // the event wholesale — the admin sets this once, not on every new drop.
            document.getElementById('vote-info-text').value = config.voteInfoText || '';
            document.getElementById('vote-info-text-el').value = config.voteInfoTextEl || '';
        } catch(e) { console.log("Maintenance config load error", e); }
    }

    // Pro Config is priced once for the whole shop; the storefront reads it from /api/status.
    async function saveProConfigPrice() {
        const proConfigPrice = parseInt(document.getElementById('proconfig-price').value);
        if (Number.isNaN(proConfigPrice) || proConfigPrice < 0) return alert("Βάλε έγκυρη τιμή.");
        const res = await fetch(`${API}/site-config`, {
            method:'POST',
            headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${TOKEN}`},
            body:JSON.stringify({ proConfigPrice })
        });
        alert(res.ok ? `PRO CONFIG PRICE: €${proConfigPrice}` : "ERROR SAVING PRICE");
    }

    // Behind the vote card's "?" button — read via /api/status by openVoteInfo() (js/modules/vote.js).
    async function saveVoteInfo() {
        const voteInfoText = document.getElementById('vote-info-text').value;
        const voteInfoTextEl = document.getElementById('vote-info-text-el').value;
        const res = await fetch(`${API}/site-config`, {
            method:'POST',
            headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${TOKEN}`},
            body:JSON.stringify({ voteInfoText, voteInfoTextEl })
        });
        alert(res.ok ? "VOTE INFO SAVED" : "ERROR SAVING VOTE INFO");
    }

    async function saveMaintenance() {
        const maintenanceMode = document.getElementById('maint-toggle').checked;
        const maintenanceMessage = document.getElementById('maint-message').value;
        await fetch(`${API}/site-config`, { method:'POST', headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${TOKEN}`}, body:JSON.stringify({ maintenanceMode, maintenanceMessage }) });
        alert(maintenanceMode ? "⚠ MAINTENANCE MODE ACTIVE" : "SITE LIVE");
    }

    // --- EVENT WIRING ---
    // Everything below replaces an inline onclick/onchange/oninput attribute. Two reasons, and the
    // second is the one that matters: inline handlers cannot run under a CSP without
    // 'unsafe-inline', and 'unsafe-inline' is exactly what would let an injected <svg onload=…>
    // execute. Removing them is what makes the strict CSP on /admin.html enforceable.
    //
    // The rows below are rebuilt on every load, so their buttons are handled by delegation on the
    // container instead of being re-bound each time. It also means an id never has to be
    // interpolated into a JavaScript string — it travels as a data attribute.
    const on = (id, event, handler) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener(event, handler);
    };

    function delegate(containerId, handler) {
        const el = document.getElementById(containerId);
        if (el) el.addEventListener('click', (ev) => {
            const target = ev.target.closest('[data-action], [data-list]');
            if (target && el.contains(target)) handler(target);
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        on('login-btn', 'click', tryLogin);
        // Enter in the password box is how anyone actually logs in
        on('admin-pass', 'keydown', (ev) => { if (ev.key === 'Enter') tryLogin(); });
        on('login-2fa-btn', 'click', tryLogin2fa);
        on('admin-code', 'keydown', (ev) => { if (ev.key === 'Enter') tryLogin2fa(); });
        on('admin-recovery', 'keydown', (ev) => { if (ev.key === 'Enter') tryLogin2fa(); });
        on('login-recovery-toggle', 'click', toggleRecovery);

        on('opt-paint-preset', 'change', (ev) => applyPaintPreset(ev.target.value));
        on('add-fps-btn', 'click', addFPS);
        on('add-review-btn', 'click', addReview);
        on('submit-btn', 'click', handleFormSubmit);
        on('cancel-btn', 'click', resetForm);
        on('user-search', 'input', renderUserList);
        on('save-maint-btn', 'click', saveMaintenance);
        on('save-proconfig-btn', 'click', saveProConfigPrice);
        on('save-vote-info-btn', 'click', saveVoteInfo);
        on('add-vote-fps-btn', 'click', addVoteFPS);
        on('upload-vote-btn', 'click', uploadVote);
        on('end-vote-btn', 'click', endVote);
        on('coupon-check-btn', 'click', () => checkCoupon(false));
        on('coupon-redeem-btn', 'click', () => checkCoupon(true));
        on('generate-code-btn', 'click', generateCode);

        delegate('inventory-list', (el) => {
            if (el.dataset.action === 'edit') edit(el.dataset.id);
            if (el.dataset.action === 'del') del(el.dataset.id);
        });
        delegate('users-list', (el) => {
            if (el.dataset.action === 'delete-user') deleteUser(el.dataset.id, el.dataset.username);
        });
        delegate('tickets-list', (el) => {
            if (el.dataset.action === 'activate-code') activateCode(el.dataset.id);
        });

        const removeTag = (el) => {
            const i = Number(el.dataset.index);
            if (Number.isNaN(i)) return;
            if (el.dataset.list === 'fps') { currentFPS.splice(i, 1); renderTags(); }
            if (el.dataset.list === 'review') removeReview(i);
            if (el.dataset.list === 'vote-fps') { currentVoteFPS.splice(i, 1); renderVoteFPS(); }
        };
        delegate('fps-area', removeTag);
        delegate('review-area', removeTag);
        delegate('v-fps-area', removeTag);
    });
