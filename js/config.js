export const CONFIG = {
    API_URL: 'https://codex-backend-9kij.onrender.com/api',
    WHATSAPP_NUM: '306912345678',
    INSTAGRAM_URL: 'https://instagram.com/codex_rigs',
    // Returns and support questions go here — the Return button in the Information window opens a
    // prefilled email to this address.
    SUPPORT_EMAIL: 'd.codexphoenix@gmail.com',
    DEFAULT_THEME: 'nebula',
    // The five themes (css/base/themes.css). colors = [accent, window colour], for the swatches and the
    // browser bar. source says where it comes from: free for everyone, the wheel, a rank, or secret (the
    // Konami code). Who has what is the server's call (codex-backend src/lib/themes.js).
    THEMES: {
        nebula:  { name: 'Nebula',  colors: ['#c084fc', '#b026ff'], source: 'free' },
        graphite: { name: 'Graphite', colors: ['#c4e46e', '#94a3b8'], source: 'free' },
        inferno: { name: 'Inferno', colors: ['#ffaa00', '#ff5e00'], source: 'wheel' },
        arctic:  { name: 'Arctic',  colors: ['#8fe8ff', '#38bdf8'], source: 'rank' },
        phantom: { name: 'Phantom', colors: ['#e9e4ff', '#e879f9'], source: 'secret' }
    },
    // Themes no longer offered, and the one a browser that had it on wears instead (Phoenix, lime on violet,
    // retired Dec 2026: Nebula is the same violet). The saved id is rewritten once (js/modules/themes.js).
    RETIRED_THEMES: { phoenix: 'nebula' },
    // The thirteen accent colours of before the themes, and the theme each became: what a browser already
    // holds (codex_theme, codex_unlocked_colors) is read through this once. Same table as the server's.
    LEGACY_COLOR_THEME: {
        '#ccff00': 'nebula', '#00f0ff': 'nebula', '#ff3333': 'nebula', '#b026ff': 'nebula',
        cyberGold: 'inferno', toxicOrange: 'inferno', neonPink: 'inferno', matrixGreen: 'inferno',
        '#ffd700': 'inferno', '#ff5e00': 'inferno', '#ff2bd6': 'inferno', '#00ff41': 'inferno',
        ultraviolet: 'arctic', arctic: 'arctic', phantom: 'arctic', '#7c4dff': 'arctic', '#8fe8ff': 'arctic', '#e9e4ff': 'arctic',
        cheatCode: 'phantom', '#ff0a54': 'phantom'
    },
    // Fallback only — the live price comes from /api/status (admin-editable). Used when the
    // status call fails and we boot in offline/fail-open mode.
    DEFAULT_PRO_CONFIG_PRICE: 30,
    // Stored with every order as the wording the customer accepted. Change it whenever the Terms in the
    // Information window change, so each order still says which version it was placed under.
    TERMS_VERSION: '2026-11-2',

    // --- 🏅 ACHIEVEMENTS ---
    // Presentation only. Which badges are unlocked, what each is worth and what rank that adds up
    // to are all decided by the API (server.js ACHIEVEMENTS / RANKS) and arrive with /api/me — the
    // client never computes them, because a client that could compute them could also fake them.
    //
    // `source` mirrors the server's registry and is what the UI reads to decide whether to report
    // an id at all: 'client' badges are the ones checkAchievement() may POST, 'server' badges are
    // granted by the API on its own and any attempt to report one is refused.
    //
    // Titles and descriptions live here rather than in i18n.js because they're tabular data tied
    // to an id, not page chrome — keeping them next to the icon means adding a badge is one entry
    // in one place instead of four edits across two files.
    // `how` is what a locked badge says (what to do to get it); `desc` is for one you have. A secret has a `hint`.
    ACHIEVEMENTS_LIST: [
        { id: 'recruited', source: 'server', icon: 'ph-identification-card',
          title: { en: 'AGENT RECRUITED', el: 'ΣΤΡΑΤΟΛΟΓΗΘΗΚΕΣ' },
          desc:  { en: 'Created a CODEX account.', el: 'Δημιούργησες λογαριασμό στο CODEX.' },
          how:   { en: 'Create a CODEX account.', el: 'Δημιούργησε λογαριασμό στο CODEX.' } },
        { id: 'identity_confirmed', source: 'server', icon: 'ph-seal-check',
          title: { en: 'IDENTITY CONFIRMED', el: 'ΤΑΥΤΟΤΗΤΑ ΕΠΙΒΕΒΑΙΩΜΕΝΗ' },
          desc:  { en: 'Verified your email address.', el: 'Επιβεβαίωσες τη διεύθυνση email σου.' },
          how:   { en: 'Verify your email address.', el: 'Επιβεβαίωσε τη διεύθυνση email σου.' } },
        { id: 'first_target', source: 'server', icon: 'ph-crosshair',
          title: { en: 'FIRST TARGET', el: 'ΠΡΩΤΟΣ ΣΤΟΧΟΣ' },
          desc:  { en: 'Saved a system to your wishlist.', el: 'Αποθήκευσες ένα σύστημα στη wishlist.' },
          how:   { en: 'Save a system to your wishlist.', el: 'Αποθήκευσε ένα σύστημα στη wishlist.' } },
        { id: 'collector', source: 'server', icon: 'ph-bookmarks-simple',
          title: { en: 'COLLECTOR', el: 'ΣΥΛΛΕΚΤΗΣ' },
          desc:  { en: 'Five systems on your wishlist.', el: 'Πέντε συστήματα στη wishlist σου.' },
          how:   { en: 'Save five systems to your wishlist.', el: 'Βάλε πέντε συστήματα στη wishlist σου.' } },
        { id: 'hoarder', source: 'server', icon: 'ph-vault',
          title: { en: 'ARMOURY KEEPER', el: 'ΦΥΛΑΚΑΣ ΟΠΛΟΣΤΑΣΙΟΥ' },
          desc:  { en: 'Ten systems on your wishlist.', el: 'Δέκα συστήματα στη wishlist σου.' },
          how:   { en: 'Save ten systems to your wishlist.', el: 'Βάλε δέκα συστήματα στη wishlist σου.' } },
        { id: 'vote_caster', source: 'server', icon: 'ph-thumbs-up',
          title: { en: 'VOTE CASTER', el: 'ΨΗΦΟΦΟΡΟΣ' },
          desc:  { en: 'Voted on a community drop.', el: 'Ψήφισες σε κοινοτικό drop.' },
          how:   { en: 'Vote on a community drop.', el: 'Ψήφισε σε ένα κοινοτικό drop.' } },
        { id: 'kingmaker', source: 'server', icon: 'ph-crown-simple',
          title: { en: 'KINGMAKER', el: 'ΡΥΘΜΙΣΤΗΣ' },
          desc:  { en: 'Voted on three community drops.', el: 'Ψήφισες σε τρία κοινοτικά drops.' },
          how:   { en: 'Vote on three community drops.', el: 'Ψήφισε σε τρία κοινοτικά drops.' } },
        { id: 'signal_intercepted', source: 'server', icon: 'ph-broadcast',
          title: { en: 'SIGNAL INTERCEPTED', el: 'ΣΗΜΑ ΣΕ ΑΚΡΟΑΣΗ' },
          desc:  { en: 'Subscribed to drop alerts.', el: 'Εγγράφηκες στις ειδοποιήσεις drop.' },
          how:   { en: 'Subscribe to drop alerts.', el: 'Γράψου στις ειδοποιήσεις drop.' } },
        { id: 'field_report', source: 'server', icon: 'ph-note-pencil',
          title: { en: 'FIELD REPORT', el: 'ΑΝΑΦΟΡΑ ΠΕΔΙΟΥ' },
          desc:  { en: 'Submitted a review with a mission code.', el: 'Έστειλες κριτική με κωδικό αποστολής.' },
          how:   { en: 'Submit a review with a mission code.', el: 'Στείλε κριτική με κωδικό αποστολής.' } },
        { id: 'veteran', source: 'server', icon: 'ph-medal-military',
          title: { en: 'VETERAN', el: 'ΒΕΤΕΡΑΝΟΣ' },
          desc:  { en: 'Account active for 30 days.', el: 'Λογαριασμός ενεργός για 30 ημέρες.' },
          how:   { en: 'Keep your account active for 30 days.', el: 'Κράτησε τον λογαριασμό σου ενεργό για 30 ημέρες.' } },
        { id: 'founder', source: 'server', icon: 'ph-flag-banner',
          title: { en: 'FOUNDING AGENT', el: 'ΙΔΡΥΤΙΚΟ ΜΕΛΟΣ' },
          desc:  { en: 'One of the first 100 agents.', el: 'Ένας από τους πρώτους 100 πράκτορες.' },
          how:   { en: 'Only for the first 100 agents.', el: 'Μόνο για τους πρώτους 100 πράκτορες.' } },

        { id: 'first_loot', source: 'client', icon: 'ph-shopping-cart',
          title: { en: 'FIRST LOOT', el: 'ΠΡΩΤΗ ΛΕΙΑ' },
          desc:  { en: 'Added an item to the cart.', el: 'Πρόσθεσες προϊόν στο καλάθι.' },
          how:   { en: 'Add an item to the cart.', el: 'Πρόσθεσε ένα προϊόν στο καλάθι.' } },
        { id: 'comparator', source: 'client', icon: 'ph-scales',
          title: { en: 'COMPARATOR', el: 'ΣΥΓΚΡΙΤΗΣ' },
          desc:  { en: 'Compared two systems in VS mode.', el: 'Σύγκρινες δύο συστήματα σε VS mode.' },
          how:   { en: 'Compare two systems in VS mode.', el: 'Σύγκρινε δύο συστήματα σε VS mode.' } },
        { id: 'deep_scan', source: 'client', icon: 'ph-magnifying-glass-plus',
          title: { en: 'DEEP SCAN', el: 'ΒΑΘΙΑ ΣΑΡΩΣΗ' },
          desc:  { en: 'Flipped a card to read its full specs.', el: 'Γύρισες κάρτα για να δεις πλήρη specs.' },
          how:   { en: 'Flip a card to read its full specs.', el: 'Γύρισε μια κάρτα για να δεις πλήρη specs.' } },
        { id: 'benchmarker', source: 'client', icon: 'ph-gauge',
          title: { en: 'BENCHMARKER', el: 'ΜΕΤΡΗΤΗΣ ΕΠΙΔΟΣΕΩΝ' },
          desc:  { en: 'Opened the FPS benchmark panel.', el: 'Άνοιξες τον πίνακα FPS.' },
          how:   { en: 'Open the FPS benchmark panel.', el: 'Άνοιξε τον πίνακα FPS.' } },
        { id: 'hacker', source: 'client', icon: 'ph-spiral',
          title: { en: 'HACKER', el: 'ΧΑΚΕΡ' },
          desc:  { en: 'Spun the reward wheel.', el: 'Γύρισες τον τροχό επάθλων.' },
          how:   { en: 'Spin the reward wheel.', el: 'Γύρισε τον τροχό επάθλων.' } },
        { id: 'terminal_access', source: 'client', icon: 'ph-terminal-window',
          title: { en: 'TERMINAL ACCESS', el: 'ΠΡΟΣΒΑΣΗ ΤΕΡΜΑΤΙΚΟΥ' },
          desc:  { en: 'Ran a command in the terminal.', el: 'Έτρεξες εντολή στο τερματικό.' },
          how:   { en: 'Run a command in the terminal.', el: 'Τρέξε μια εντολή στο τερματικό.' } },
        { id: 'polyglot', source: 'client', icon: 'ph-translate',
          title: { en: 'POLYGLOT', el: 'ΠΟΛΥΓΛΩΣΣΟΣ' },
          desc:  { en: 'Switched the interface language.', el: 'Άλλαξες τη γλώσσα της διεπαφής.' },
          how:   { en: 'Switch the interface language.', el: 'Άλλαξε τη γλώσσα της διεπαφής.' } },
        { id: 'night_owl', source: 'client', icon: 'ph-moon-stars',
          title: { en: 'NIGHT OWL', el: 'ΝΥΧΤΟΠΟΥΛΙ' },
          desc:  { en: 'Browsed the codex between 00:00 and 05:00.', el: 'Περιηγήθηκες μεταξύ 00:00 και 05:00.' },
          how:   { en: 'Browse the codex between 00:00 and 05:00.', el: 'Περιηγήσου μεταξύ 00:00 και 05:00.' } },
        // Secrets: shown as "???" with a hint until found (achievements.js badgeCards)
        { id: 'nice_try', source: 'client', secret: true, icon: 'ph-shield-warning',
          title: { en: 'NICE TRY', el: 'ΔΕΝ ΠΕΡΑΣΕ' },
          desc:  { en: 'Asked the terminal for more power than you have.', el: 'Ζήτησες από το τερματικό περισσότερη εξουσία απ’ όση έχεις.' },
          hint:  { en: 'Some doors are not meant for visitors.', el: 'Κάποιες πόρτες δεν είναι για επισκέπτες.' } },
        { id: 'scorched_earth', source: 'client', secret: true, icon: 'ph-fire',
          title: { en: 'SCORCHED EARTH', el: 'ΚΑΜΕΝΗ ΓΗ' },
          desc:  { en: 'Tried to wipe everything. It was a joke.', el: 'Προσπάθησες να σβήσεις τα πάντα. Ήταν πλάκα.' },
          hint:  { en: 'Never type this on a real machine.', el: 'Μην το γράψεις ποτέ σε αληθινό μηχάνημα.' } },
        { id: 'curious_agent', source: 'client', secret: true, icon: 'ph-detective',
          title: { en: 'CURIOUS AGENT', el: 'ΠΕΡΙΕΡΓΟΣ ΠΡΑΚΤΟΡΑΣ' },
          desc:  { en: 'Found the three hidden commands: ls, whoami, matrix.', el: 'Βρήκες τις τρεις κρυφές εντολές: ls, whoami, matrix.' },
          hint:  { en: 'The terminal knows more than ‘help’ says.', el: 'Το τερματικό ξέρει περισσότερα απ’ όσα λέει το ‘help’.' } },
        { id: 'cheat_code', source: 'client', secret: true, icon: 'ph-game-controller',
          title: { en: 'CHEAT CODE', el: 'CHEAT CODE' },
          desc:  { en: 'Entered the oldest code in gaming. A secret colour is yours.', el: 'Έβαλες τον πιο παλιό κωδικό του gaming. Ένα κρυφό χρώμα είναι δικό σου.' },
          hint:  { en: 'Up, up… old gamers know the rest.', el: 'Πάνω, πάνω… οι παλιοί gamers ξέρουν τη συνέχεια.' } }
    ],

    // Display names for the ranks the API reports. Thresholds are deliberately NOT here — the
    // server owns them, and duplicating the numbers is how the two ends drift apart.
    RANK_NAMES: {
        recruit:    { en: 'RECRUIT',     el: 'ΝΕΟΣΥΛΛΕΚΤΟΣ' },
        operative:  { en: 'OPERATIVE',   el: 'ΠΡΑΚΤΟΡΑΣ' },
        fieldAgent: { en: 'FIELD AGENT', el: 'ΕΠΙΧΕΙΡΗΣΙΑΚΟΣ' },
        specialist: { en: 'SPECIALIST',  el: 'ΕΙΔΙΚΟΣ' },
        eliteAgent: { en: 'ELITE AGENT', el: 'ΕΠΙΛΕΚΤΟΣ' },
        phantom:    { en: 'PHANTOM',     el: 'ΦΑΝΤΑΣΜΑ' }
    },
    // Each rank's badge: the profile emblem and the mark by a reviewer's name
    RANK_ICONS: {
        recruit: 'ph-user-circle', operative: 'ph-shield-check', fieldAgent: 'ph-crosshair',
        specialist: 'ph-identification-card', eliteAgent: 'ph-star-four', phantom: 'ph-crown'
    }
};

// Εξαγωγή στο window για να υπάρχει πρόσβαση αν χρειαστεί κάπου global
window.CONFIG = CONFIG;
