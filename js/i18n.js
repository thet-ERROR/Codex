// js/i18n.js
const translations = {
    el: {
        sideSettings: "Ρυθμίσεις συστήματος", sideInfo: "Πληροφορίες: εγγύηση, όροι, υποστήριξη",
        sideWheel: "Καθημερινή περιστροφή", sideLang: "Αλλαγή γλώσσας", sideSocial: "Κοινωνικά δίκτυα", sideDiscord: "Discord",
        mascotAdminTitle: "Ο admin σε περιμένει!", mascotAdminText: "Πάτα από κάτω και γράψ' του στο WhatsApp.", mascotAdminGo: "Πάμε στο WhatsApp",
        finderCardTitle: "Δεν βρήκες αυτό που θες;", finderCardText: "Πες μου μέχρι πόσα θέλεις να δώσεις και σου δείχνω ποια PC σου ταιριάζουν.", finderBtn: "Βρες μου PC", finderTalk: "Μίλα μαζί μας",
        finderHintTitle: "Δεν ξέρεις ποιο να πάρεις;", finderHintText: "Πες μου το budget σου και σου βρίσκω ποια σου ταιριάζουν.",
        sideQr: "QR για το κινητό", qrTitle: "Άνοιξέ το στο κινητό", qrText: "Σκάναρε τον κωδικό με την κάμερα του κινητού σου και το site ανοίγει εκεί.",
        qrCopy: "Αντιγραφή συνδέσμου", qrShare: "Κοινοποίηση", qrLoading: "Φόρτωση…", qrFailed: "Ο κωδικός QR δεν φόρτωσε. Αντέγραψε τον σύνδεσμο από κάτω.",
        sideInstagram: "Instagram", sideDropAlerts: "Ειδοποιήσεις νέων PC", sideReviews: "Κριτικές", sideTerminal: "Τερματικό",
        termHint: "Γράψε 'help' ή πάτα μια εντολή από κάτω.", termHelpHead: "ΔΙΑΘΕΣΙΜΕΣ ΕΝΤΟΛΕΣ:",
        termH_help: "αυτή η λίστα", termH_theme: "νύχτα / ημέρα", termH_color: "θέμα (look) του site",
        termH_sound: "ήχος on / off", termH_lang: "γλώσσα el / en", termH_vote: "η ψηφοφορία τώρα",
        termH_cart: "τι έχει το καλάθι", termH_tour: "ξανά η ξενάγηση", termH_clear: "καθαρισμός", termH_exit: "κλείσιμο", ramRushFailed: "Το παιχνίδι δεν φόρτωσε. Δοκίμασε ξανά.",
        termThemeUsage: "Χρήση: theme night | day | auto", termThemeSet: "Λειτουργία: {mode}",
        termMode_night: "ΝΥΧΤΑ", termMode_day: "ΗΜΕΡΑ", termMode_auto: "ΑΥΤΟΜΑΤΗ (ανάλογα με την ώρα)",
        termColorList: "Διάλεξε θέμα (🔒 = κλειδωμένο):", termColorSet: "Θέμα: {name}",
        termColorUnknown: "Άγνωστο θέμα. Δοκίμασε: {list}",
        termSoundUsage: "Χρήση: sound on | off", termSoundOn: "Ήχος: ΑΝΟΙΧΤΟΣ", termSoundOff: "Ήχος: ΚΛΕΙΣΤΟΣ",
        termLangUsage: "Χρήση: lang el | en", termLangSet: "Γλώσσα: {lang}",
        termVoteCount: "{votes} / {target} ψήφοι", termVoteTime: "Κλείνει σε {time}", termVoteVoted: "Έχεις ήδη ψηφίσει.",
        termCartEmpty: "Το καλάθι είναι άδειο.", termCartTotal: "ΣΥΝΟΛΟ: {total}", termTour: "Ξεκινά η ξενάγηση...",
        termUnknown: "Άγνωστη εντολή: {cmd}. Γράψε 'help'.", termDidYouMean: "Εννοούσες '{cmd}';",
        termWhoami: "Ταυτότητα: CODEX.",
        termSudo: "Nice try, agent. Δεν είσαι στη λίστα των sudoers. Το περιστατικό θα αναφερθεί. (Αστειεύομαι.)",
        termLsHead: "projects/", termLsEmpty: "(άδειο — τα συστήματα φορτώνουν ακόμα)",
        termRm1: "Διαγραφή του / ...", termRm2: "Διαγράφηκε το /boot ... /usr ... /home ... /opt/codex ...", termRm3: "Πλάκα κάνω. Τίποτα δεν χάθηκε. Το Codex δεν σβήνεται τόσο εύκολα.", termRmNope: "rm: δεν έχεις δικαίωμα.",
        termMatrixOn: ">> ΞΥΠΝΑ, ΠΡΑΚΤΟΡΑ.", termMatrixOff: ">> ΕΠΑΝΑΦΟΡΑ ΣΤΗΝ ΠΡΑΓΜΑΤΙΚΟΤΗΤΑ.",

        reviewsLabel: "Κριτικές", writeReviewBtn: "[+] Γράψε κριτική",
        profileBtnAria: "Προφίλ", rcRatingLabel: "Βαθμολογία (1 έως 5)", missionReasonLabel: "Τι δεν πάει καλά",
        reviewsVerified: "Επαληθευμένη αγορά", reviewsDeliveries: "{n} παραδόσεις",
        reviewsVerifiedNote: "Οι κριτικές με ✓ γράφτηκαν με κωδικό που υπάρχει μόνο μέσα στη συσκευασία του PC.", cartLabel: "Καλάθι",
        packGaming: "GAMING", packStreaming: "STREAMING", packCoding: "CODING",
        armoryLocked: "Οπλοστάσιο κλειδωμένο", voteProgressLabel: "Πρόοδος",
        vsModeReady: "Λειτουργία VS έτοιμη", vsHalf: "1/2 · πρόσθεσε άλλο ένα", vsAddOne: "Διάλεξε ακόμα ένα σύστημα για να τα συγκρίνεις", chatTop: "Βοήθεια επιλογής", chatBtn: "Sniffy · Βοήθεια επιλογής", chatBack: "ΠΙΣΩ",

        extrasLabel: "Έξτρα", inspectTabLore: "Περιγραφή",
        storageLabel: "Επέκταση αποθηκευτικού χώρου", storageOptStandard: "Στάνταρ (χωρίς επιπλέον)",
        storageOptHdd: "+ 1TB HDD", storageOptSsd: "+ 1TB SSD",

        proConfigTitle: "Pro Configuration",
        proConfigInfoTitle: "Τι περιλαμβάνει το Pro Configuration",
        proConfigInfoText: "Το σύστημα παραδίδεται ρυθμισμένο από εμάς, έτοιμο για χρήση:<br><br>✓ <strong>Ενεργοποίηση XMP/EXPO</strong> — η μνήμη RAM τρέχει στην πραγματική της ταχύτητα και όχι στην υποβαθμισμένη προεπιλογή.<br>✓ <strong>Καθαρισμός startup</strong> — αφαίρεση περιττών προγραμμάτων εκκίνησης για γρηγορότερο άνοιγμα.<br>✓ <strong>Πλάνο High Performance</strong> — ενεργοποίηση του σχεδίου υψηλών επιδόσεων στις ρυθμίσεις ενέργειας.<br>✓ <strong>Αφαίρεση διαφημίσεων Windows</strong> — απενεργοποίηση προτεινόμενου περιεχομένου και ειδοποιήσεων προώθησης.<br><br><em>Καμία αλλαγή δεν επηρεάζει την εγγύηση του συστήματος.</em>",

        paintTitle: "Custom βαφή",
        paintLeadTime: "⏱ Χρόνος προετοιμασίας: +{hours} ώρες για τη σωστή σκλήρυνση της βαφής (+2–3 εργάσιμες στην παράδοση).",
        paintNoReturnText: "⚠ Εξατομικευμένο προϊόν: κατασκευάζεται βάσει της δικής σου επιλογής. Σύμφωνα με τον ν. 2251/1994 και την Οδηγία 2011/83/ΕΕ, τα προϊόντα κατά παραγγελία <strong>εξαιρούνται από το δικαίωμα αναιτιολόγητης υπαναχώρησης 14 ημερών</strong>. Η <strong>νόμιμη εγγύηση 2 ετών για ελαττώματα ισχύει κανονικά</strong>.",
        paintDeclineBtn: "ΑΚΥΡΩΣΗ", paintAcceptBtn: "ΑΠΟΔΟΧΗ & ΕΦΑΡΜΟΓΗ",

        priceBaseLabel: "Βάση", priceTotalLabel: "Σύνολο",
        cartOptStandard: "Στάνταρ",

        wheelTitle: "Γύρισε τον τροχό", wheelLegendTitle: "Πιθανά έπαθλα",
        rewardInferno: "Θέμα Inferno", rewardCoupon: "Κουπόνι 5%",

        trustWarrantyTitle: "Νόμιμη εγγύηση 2 ετών",
        trustWarrantyText: "Κάθε σύστημα καλύπτεται από τη νόμιμη εγγύηση 2 ετών για ελαττώματα, σύμφωνα με την ισχύουσα νομοθεσία περί προστασίας καταναλωτή.",
        trustReturnTitle: "Δικαίωμα υπαναχώρησης 14 ημερών",
        trustReturnText: "Έχεις δικαίωμα υπαναχώρησης εντός 14 ημερολογιακών ημερών από την παραλαβή, χωρίς αιτιολόγηση, σύμφωνα με την ενωσιακή νομοθεσία εξ αποστάσεως πωλήσεων. Εξαίρεση: η custom βαφή, που φτιάχνεται κατά παραγγελία.",
        trustShippingTitle: "Αποστολή εντός Ελλάδας",
        trustShippingText: "Ασφαλής συσκευασία και παράδοση σε όλη την Ελλάδα, με πλήρη έλεγχο λειτουργίας πριν την αποστολή.",

        settingsTitle: "Ρυθμίσεις συστήματος", themeLabel: "Θέμα", themeFree: "Δωρεάν", themeWheel: "Ημερήσιος τροχός", themeRank: "Elite Agent · 700 XP", themeSecret: "Μυστικό", themeNeon: "Neon", themeGroupFree: "Δωρεάν", themeGroupEarned: "Κερδίζονται", themeCleanTag: "Καθαρό · υψηλή αντίθεση",
        settingsSound: "Ήχος & μουσική", settingsLanguage: "Γλώσσα", settingsReplayTour: "Δες ξανά την ξενάγηση",
        themesLockedNote: "Ό,τι κερδίζεις μένει στον λογαριασμό σου (απαιτείται σύνδεση).", colorsSpinBtn: "Γύρνα τον τροχό",
        toastThemeLocked: "Κλειδωμένο θέμα.", toastThemeWheel: "Το {name} είναι κλειδωμένο — γύρνα τον Ημερήσιο Τροχό για να το ξεκλειδώσεις.", toastThemeRank: "Το {name} είναι κλειδωμένο — ξεκλειδώνει στο επίπεδο {rank}.", toastThemeRankAny: "Το {name} είναι κλειδωμένο — ξεκλειδώνει ανεβαίνοντας επίπεδο στο προφίλ σου.",
        rankUpToast: "ΝΕΟ ΕΠΙΠΕΔΟ: {rank}",
        cardExtraFrom: "από +{price}", extraLocked: "Μη διαθέσιμο σε αυτό το σύστημα", rankLadderTitle: "Επίπεδα", rankInfoTitle: "Πώς δουλεύουν τα επίπεδα", rankStepNow: "ΤΩΡΑ", rankStepLeft: "{n} XP ακόμα", rankStepSpins: "+{n} περιστρ.",
        rankInfoIntro: "Κάθε επίτευγμα που ξεκλειδώνεις δίνει XP, και τα XP ανεβάζουν το επίπεδό σου.",
        rankInfoXp: "Κέρδισε XP από τα επιτεύγματα: επιβεβαίωσε το email σου, αποθήκευσε συστήματα στη λίστα επιθυμιών, ψήφισε, γράψε κριτική και άλλα.",
        rankInfoRank: "Κάθε επίπεδο έχει ένα όριο XP. Η μπάρα δείχνει πόσο μακριά είσαι από το επόμενο.",
        rankInfoSpins: "Κάποια επίπεδα δίνουν έξτρα περιστροφές στον τροχό. Φυλάσσονται για σένα και χρησιμοποιούνται μετά τις 3 ημερήσιες προσπάθειες, χωρίς να τις καθυστερούν.",
        rankInfoColors: "Το επίπεδο Elite Agent (700 XP) ξεκλειδώνει το θέμα Arctic, που το παίρνεις μόνο έτσι, ποτέ από τον τροχό.",
        specInThis: "Σε αυτό το σύστημα", specWhatLabel: "Τι κάνει", specNoteLabel: "Γι' αυτό το κομμάτι",
        specName: { cpu: "Επεξεργαστής (CPU)", gpu: "Κάρτα γραφικών (GPU)", ram: "Μνήμη RAM", ssd: "Αποθήκευση (SSD)", mobo: "Μητρική κάρτα", psu: "Τροφοδοτικό (PSU)", case: "Κουτί (Case)" },
        specWhat: {
            cpu: "Ο «εγκέφαλος» του υπολογιστή: εκτελεί τα προγράμματα και τη λογική των παιχνιδιών. Περισσότεροι πυρήνες βοηθούν σε streaming, μοντάζ και πολλά ανοιχτά προγράμματα μαζί.",
            gpu: "Ζωγραφίζει την εικόνα που βλέπεις. Είναι το κομμάτι που κρίνει περισσότερο πόσα FPS θα έχεις στα παιχνίδια και σε ποια ανάλυση.",
            ram: "Η γρήγορη μνήμη εργασίας: κρατά ό,τι τρέχει αυτή τη στιγμή. Με 16 GB τρέχουν άνετα τα σημερινά παιχνίδια· 32 GB βοηθούν σε streaming και μοντάζ.",
            ssd: "Εκεί μένουν τα Windows, τα παιχνίδια και τα αρχεία σου. Ένας γρήγορος NVMe δίσκος σημαίνει γρήγορη εκκίνηση και μικρούς χρόνους φόρτωσης.",
            mobo: "Η βάση που ενώνει όλα τα κομμάτια μεταξύ τους. Ορίζει τι μπορεί να προστεθεί αργότερα: μνήμη, δίσκοι, θύρες USB, Wi-Fi.",
            psu: "Δίνει ρεύμα σε όλα τα κομμάτια, σταθερά και με ασφάλεια. Ένα καλό τροφοδοτικό προστατεύει το σύστημα και αφήνει περιθώριο για αναβάθμιση.",
            case: "Το κουτί που κρατά και προστατεύει όλα τα κομμάτια. Η καλή ροή αέρα κρατά το σύστημα δροσερό και αθόρυβο, και δίνει χώρο για αναβαθμίσεις."
        },
        rankInfoBadge: "Το επίπεδό σου φαίνεται ως σήμα στο προφίλ σου και δίπλα στο όνομά σου στις κριτικές που γράφεις συνδεδεμένος.",
        rankInfoOnce: "Κάθε ανταμοιβή δίνεται μία φορά — την πρώτη φορά που φτάνεις σε εκείνο το επίπεδο.", rankUpSpins: "+{n} περιστροφές στον τροχό", rankUpColor: "θέμα {name}",
                konamiFound: "↑↑↓↓←→←→BA — ΚΡΥΦΟ ΘΕΜΑ: PHANTOM",
                closeLabel: "Κλείσιμο",

        // Ενιαίο παράθυρο Πληροφοριών (index.html #info-modal): Εγγύηση & Επιστροφές / Όροι / Υποστήριξη
        infoTitle: "Πληροφορίες", infoTabReturns: "Εγγύηση & Επιστροφές", infoTabTerms: "Όροι", infoTabSupport: "Υποστήριξη",
        returnHowTitle: "Πώς κάνω επιστροφή",
        returnHowText: "Πάτα «Επιστροφή» και θα ανοίξει το email σου με έτοιμο μήνυμα. Συμπλήρωσε τα στοιχεία και στείλ' το μέσα σε 14 ημέρες από την παραλαβή· θα σου απαντήσουμε με τα επόμενα βήματα.",
        returnBtn: "Επιστροφή", returnCopyBtn: "Αντιγραφή email", returnCopied: "Το email αντιγράφηκε",
        returnMailSubject: "Αίτημα επιστροφής — PHOENIX CODEX",
        returnMailBody: "Γεια σας,\n\nθέλω να κάνω επιστροφή.\n\nΌνομα:\nΣύστημα (PC):\nΗμερομηνία παραλαβής:\nΛόγος επιστροφής:\n\nΕυχαριστώ",
        returnMailBodyCode: "Γεια σας,\n\nθέλω να κάνω επιστροφή.\n\nΣύστημα: {pc}\nΚωδικός κουτιού: {code}\nΛόγος: {reason}\n\nΌνομα:\nΗμερομηνία παραλαβής:\n\nΕυχαριστώ",
        supportFaqTitle: "Βοήθεια επιλογής PC", supportFaqText: "Πες μας τι κάνεις ή πόσα θες να δώσεις και σε πάμε στο σωστό σύστημα",
        findAsk: "Μέχρι πόσα θέλεις να δώσεις;", findUpTo: "Έως {max} €", findAny: "Όσο χρειαστεί", findCount: "{n} συστήματα", findCountOne: "1 σύστημα",
        findFits: "{n} σου ταιριάζουν:", findFitsOne: "1 σου ταιριάζει:", findSee: "Δες το", findVs: "Σύγκρινε τα δύο πρώτα", findMore: "Δες άλλα {n}",
        findNone: "Δεν υπάρχει διαθέσιμο σύστημα αυτή τη στιγμή. Δες τι έρχεται σύντομα στα LIVE DROPS.", findSeeAll: "Δες τα συστήματα",
        budgetUnder: "Έως €{max}", budgetOver: "Πάνω από €{min}", budgetClear: "Καθάρισε το φίλτρο",
        supportEmailTitle: "Στείλε μας email", supportCodeTitle: "Έχεις κωδικό από το κουτί;",
        supportCodeText: "Γράψε κριτική για το PC σου με τον κωδικό από τη συσκευασία· ισχύει 14 ημέρες από την παράδοση.",

        newsletterTitle: "Ειδοποιήσεις νέων PC", newsletterDesc: "Ειδοποιήσου μόλις βγει νέο PC ή ξεκινήσει ψηφοφορία.", newsletterBtn: "Ενεργοποίηση ειδοποιήσεων",
        reviewCodeTitle: "Επιβεβαιωμένη κριτική", reviewCodeBtn: "Αποστολή", rcUserPlaceholder: "Όνομα πράκτορα", rcTextPlaceholder: "Απόδοση συστήματος...",

        missionTitle: "Πώς πάει το νέο σου PC;", missionWindowLabel: "Το παράθυρο κλείνει σε",
        missionKeepTitle: "Όλα δουλεύουν τέλεια", missionKeepText: "Κράτα το σύστημα και πες στους άλλους πώς τρέχει.",
        missionKeepBtn: "Γράψε κριτική",
        missionReportTitle: "Κάτι δεν πάει καλά;", missionReportText: "Διάλεξε τι συμβαίνει και θα ανοίξει το email σου με έτοιμο μήνυμα επιστροφής.",
        missionSelectReason: "Διάλεξε το πρόβλημα...", missionReason1: "Χαμηλότερα FPS από όσα γράφει", missionReason2: "Βλάβη υλικού / δεν ανοίγει",
        missionReason3: "Τα specs δεν ταιριάζουν με την αγγελία", missionReason4: "Κάτι άλλο",
        missionReturnBtn: "Ξεκίνα επιστροφή",

        loginTitle: "Σύνδεση", usernamePlaceholder: "Όνομα χρήστη", passwordPlaceholder: "Κωδικός",
        loginBtn: "Σύνδεση", lostAccessLink: "[ Ξέχασες τον κωδικό; ]",

        dossierProfileLabel: "[Προφίλ]", dossierOrdersHeading: "Οι παραγγελίες μου", dossierNoOrders: "Δεν υπάρχουν παραγγελίες ακόμα.", dossierNoOrdersSub: "Ξεκίνησε τις αγορές σου και θα βλέπεις εδώ τις παραγγελίες σου.", dossierJourney: "Το ταξίδι σου ξεκινά εδώ",
        dossierWishlistHeading: "Λίστα επιθυμιών", dossierWishlistSub: "(Αποθηκευμένα συστήματα)", dtabOrders: "Παραγγελίες", dtabWishlist: "Wishlist", dtabAchievements: "Επιτεύγματα", dtabRanks: "Επίπεδα",
        dossierAchievementsHeading: "Επιτεύγματα", dossierSignIn: "> Σύνδεση", dossierRegister: "> Εγγραφή", dossierSignOut: "Αποσύνδεση",
        dossierNoTargets: "> Κανένας στόχος κλειδωμένος.", dossierRemoveTarget: "Αφαίρεση από τη λίστα",

        // Προόδος πράκτορα. Τα ονόματα των βαθμίδων ζουν στο CONFIG.RANK_NAMES, όχι εδώ — τα
        // κατεβάζει ο server με το id τους και το config κρατά μόνο την εμφάνιση.
        achUnlocked: "ΞΕΚΛΕΙΔΩΤΟ", achLocked: "ΚΛΕΙΔΩΜΕΝΟ", achNext: "Επόμενος στόχος", achSecret: "Μυστικό", achUnlockedPrefix: "ΕΠΙΤΕΥΓΜΑ",
        xpToNextRank: "{xp} XP → {next} XP για {rank}", xpMaxRank: "{xp} XP — ανώτατη βαθμίδα",
        chipWishlist: "ΛΙΣΤΑ", chipAchievements: "ΕΠΙΤΕΥΓΜΑΤΑ", chipInCart: "ΣΤΟ ΚΑΛΑΘΙ",
        achViewAll: "ΟΛΑ ΤΑ ΕΠΙΤΕΥΓΜΑΤΑ",

        signupTitle: "Νέα εγγραφή", emailPlaceholder: "Email",
        regSubscribeLabel: "🔔 Θέλω ειδοποιήσεις για νέα drops", signupBtn: "Εγγραφή",

        forgotTitle: "Πρωτόκολλο ανάκτησης", forgotBtn: "Αποστολή κωδικού",
        resetTitle: "Νέα στοιχεία πρόσβασης", resetTokenPlaceholder: "Κωδικός", resetNewPassPlaceholder: "Νέος κωδικός", resetBtn: "Ενημέρωση συστήματος",

        achievementsTitle: "Αρχείο πράκτορα", compareTitle: "Λειτουργία VS",
        // The body text moved to SiteConfig.voteInfoTextEl (admin-editable) — only the modal's
        // title stays a translation-file string, see openVoteInfo() in js/modules/vote.js.
        voteInfoTitle: "Πώς λειτουργεί",
        // VOTE tab (js/modules/vote.js) — μία κάρτα, ένα κουμπί ανά κατάσταση
        voteStatus_none: "ΧΩΡΙΣ ΨΗΦΟΦΟΡΙΑ", voteStatus_upcoming: "ΕΡΧΕΤΑΙ ΣΥΝΤΟΜΑ", voteStatus_open: "ΨΗΦΟΦΟΡΙΑ ΑΝΟΙΧΤΗ",
        voteStatus_unlocked: "ΞΕΚΛΕΙΔΩΘΗΚΕ", voteStatus_closed: "ΟΛΟΚΛΗΡΩΘΗΚΕ", voteStatus_loading: "ΦΟΡΤΩΣΗ...",
        voteHowItWorks: "Πώς λειτουργεί", voteNoneTitle: "Καμία ψηφοφορία τώρα",
        voteMsgNone: "Το επόμενο κοινοτικό drop έρχεται σύντομα. Θες να μάθεις πρώτος πότε ανοίγει η ψηφοφορία;",
        voteStampSale: "Στα Live Drops", voteStampSoon: "Έρχεται σύντομα", voteStampSold: "Πουλήθηκε", voteStampGone: "Μη διαθέσιμο", voteGoneNext: "Η επόμενη έρχεται.", voteNotifyNext: "Ειδοποίησέ με για την επόμενη",
        voteWon: "Το ξεκλείδωσε η κοινότητα με {n} ψήφους!", voteWonOne: "Το ξεκλείδωσε η κοινότητα με 1 ψήφο!", voteEnded: "Η ψηφοφορία ολοκληρώθηκε.", voteSoldNext: "Αυτό βρήκε σπίτι, το επόμενο έρχεται.",
        voteEstPrice: "~{price} · εκτίμηση", votePriceTbd: "Τιμή: σύντομα",
        voteCount: "{n} / {target} ψήφοι", voteRemainingOne: "1 ψήφος ακόμα", voteRemainingMany: "{n} ψήφοι ακόμα",
        voteOpensIn: "Ανοίγει σε {time}", voteClosesIn: "Κλείνει σε {time}",
        voteNotifyBtn: "Ειδοποίησέ με", voteLoginBtn: "Σύνδεση για να ψηφίσεις", voteVerifyBtn: "Επιβεβαίωσε το email σου",
        voteCastBtn: "Ψήφισε · +50 XP", voteDoneBtn: "✓ Η ψήφος σου μετρήθηκε", voteSeeLiveBtn: "Δες το στα Live Drops",
        voteHelpUpcoming: "Θα μπορείς να ψηφίσεις μόλις ανοίξει η ψηφοφορία.",
        voteHelpGuest: "Δωρεάν λογαριασμός · 1 ψήφος ανά πράκτορα.", voteSignupLink: "Εγγραφή",
        voteHelpVerify: "Η ψήφος σου ξεκλειδώνει μόλις επιβεβαιώσεις το email σου.",
        voteHelpCan: "1 ψήφος ανά πράκτορα — μετράει αμέσως.",
        voteHelpVoted: "Φέρε κι άλλους για να ξεκλειδώσει πιο γρήγορα.", voteShareLink: "Μοιράσου",
        voteToastCounted: "Η ψήφος σου μετρήθηκε!", voteToastAlready: "Έχεις ήδη ψηφίσει σε αυτό το drop.",
        voteToastFailed: "Η ψήφος δεν πέρασε — δοκίμασε ξανά σε λίγο.",
        voteUnlockedToast: "🔓 Το {name} ξεκλειδώθηκε — είναι στα Live Drops!",
        voteShareText: "Ψήφισε για να ξεκλειδώσει το {name} στο PHOENIX CODEX!", linkCopied: "Ο σύνδεσμος αντιγράφηκε",
        voteInfoDefault: "Κοινοτικά drops: η κοινότητα ψηφίζει για να ξεκλειδώσει ένα μυστηριώδες PC.\n\n1. Η ψηφοφορία ανοίγει την ημερομηνία που φαίνεται.\n2. Κάθε συνδεδεμένος πράκτορας με επιβεβαιωμένο email έχει μία ψήφο.\n3. Αν μαζευτούν οι ψήφοι πριν λήξει ο χρόνος, το PC ξεκλειδώνει και μπαίνει αμέσως στα Live Drops, έτοιμο για παραγγελία.\n4. Αν λήξει πρώτα ο χρόνος, το PC έρχεται κι αυτό στα Live Drops με το κλείσιμο της ψηφοφορίας.",
        communityDropBadge: "ΚΟΙΝΟΤΙΚΟ DROP",
        // Τροχός + κουπόνια (wheel.js, dashboard, καλάθι)
        wheelSpinsLeft: "ΠΡΟΣΠΑΘΕΙΕΣ: {n}/{max}", wheelBonusSpins: " · +{n} ΜΠΟΝΟΥΣ", wheelLoginRequired: "Συνδέσου για να γυρίσεις τον τροχό.",
        wheelGuestLine: "ΣΥΝΔΕΣΟΥ ΓΙΑ ΝΑ ΓΥΡΙΣΕΙΣ · 3 ΠΡΟΣΠΑΘΕΙΕΣ ΤΗ ΜΕΡΑ", wheelVerifyLine: "ΕΠΙΒΕΒΑΙΩΣΕ ΤΟ EMAIL ΣΟΥ ΓΙΑ ΝΑ ΓΥΡΙΣΕΙΣ",
        authNoAccount: "Δεν έχεις λογαριασμό;", authSignupLink: "Εγγραφή", authHaveAccount: "Έχεις ήδη λογαριασμό;", authLoginLink: "Σύνδεση",
        wheelError: "Ο τροχός δεν απάντησε — δοκίμασε ξανά σε λίγο.", wheelNoSpins: "Τελείωσαν οι προσπάθειες — ξανά σε {time}.",
        wheelSkinNew: "> ΞΕΚΛΕΙΔΩΣΕΣ ΤΟ ΘΕΜΑ {name} — ΕΦΑΡΜΟΣΤΗΚΕ ΣΤΟ SITE.", wheelSkinAgain: "> ΤΟ ΘΕΜΑ {name} ΤΟ ΕΙΧΕΣ ΗΔΗ — ΕΦΑΡΜΟΣΤΗΚΕ ΞΑΝΑ.",
        wheelCouponWon: "> ΚΕΡΔΙΣΕΣ ΚΟΥΠΟΝΙ -{p}%: {code} — ισχύει έως {until}. Το βρίσκεις στο προφίλ σου και στο καλάθι.",
        wheelCouponToast: "🎟 Κέρδισες κουπόνι -{p}%!", wheelBlank: "> ΤΙΠΟΤΑ ΑΥΤΗ ΤΗ ΦΟΡΑ — ΔΟΚΙΜΑΣΕ ΞΑΝΑ.", wheelBlankLast: "> ΤΙΠΟΤΑ ΑΥΤΗ ΤΗ ΦΟΡΑ — ΤΕΛΕΙΩΣΑΝ ΟΙ ΠΡΟΣΠΑΘΕΙΕΣ.",
        dossierCouponsHeading: "Κουπόνια", dossierNoCoupons: "> Κανένα κουπόνι ακόμα — κέρδισε ένα στον Ημερήσιο Τροχό.",
        couponUsed: "Χρησιμοποιήθηκε", couponValidUntil: "Ισχύει έως {until}", couponCopy: "Αντιγραφή κωδικού", couponCopied: "Ο κωδικός {code} αντιγράφηκε",
        cartCouponLabel: "Κουπόνι", cartCouponNone: "Χωρίς κουπόνι", cartCouponLine: "Έκπτωση κουπονιού (-{p}%)",
        // Τίτλος πάνω από την κάρτα (renderStageHeading στο catalog.js)
        stageLive: "Διαθέσιμα συστήματα", stagePromise: "Έτοιμα PC · με εγγύηση · επιστροφή 14 ημερών", stageStarter: "Διάλεξε πακέτο", stagePack: "Πακέτο {pack}", stageVote: "Κοινοτική ψηφοφορία",
        packGamingDesc: "Esports και βαριά AAA παιχνίδια", packStreamingDesc: "Παίζεις και κάνεις stream μαζί", packCodingDesc: "Development, πολλά παράθυρα, αθόρυβο",
        packSoon: "Έρχονται σύντομα",
        stageCountOne: "1 σύστημα", stageCountMany: "{n} συστήματα", stageEmpty: "Δεν υπάρχουν συστήματα εδώ ακόμα — έρχονται σύντομα.",
        stageEmptyFilter: "Κανένα έτοιμο σύστημα σε αυτό το budget. Θες κάτι πιο δυνατό; Το φτιάχνω custom — μίλα μου.", stageCustomBtn: "Μίλα μου",
        membersOnlyBadge: "ΠΡΟΤΕΡΑΙΟΤΗΤΑ ΜΕΛΩΝ ΕΩΣ {until}", membersOnlyBtn: "Σύνδεση για πρόσβαση μελών",
        membersOnlyAlert: "Μέχρι {until} το παραγγέλνουν μόνο τα μέλη — συνδέσου για να το πάρεις πρώτος.",
        voteHelpUnlockedMembers: "Προτεραιότητα για τα μέλη έως {until}, μετά για όλους · 1 τεμάχιο.",

        // Όροι — HTML (data-i18n-html): ο τίτλος του κάθε σημείου είναι <strong>, τα data-info-go είναι συνδέσεις προς άλλη καρτέλα
        rules1: "<strong>Παραγγελίες.</strong> Η παραγγελία καταχωρείται στο site και παίρνει αριθμό· το σύστημα δεσμεύεται για εσένα και δεν πωλείται σε άλλον. Την πληρωμή και τα μεταφορικά τα συμφωνούμε μαζί σου στο WhatsApp. Μπορείς να ακυρώσεις από τη σελίδα της παραγγελίας όσο δεν έχει πακεταριστεί.",
        rules2: "<strong>Τιμές.</strong> Οι τιμές περιλαμβάνουν ΦΠΑ, εκτός αν αναφέρεται διαφορετικά.",
        rules3: "<strong>Επιστροφές & εγγύηση.</strong> Ισχύει δικαίωμα υπαναχώρησης 14 ημερών και νόμιμη εγγύηση 2 ετών — δες την καρτέλα <a href=\"#\" data-info-go=\"returns\">Εγγύηση & Επιστροφές</a>.",
        rules4: "<strong>Custom βαφή.</strong> Η βαφή φτιάχνεται κατά παραγγελία, με βάση τη δική σου επιλογή. Για αυτήν δεν γίνεται επιστροφή λόγω αλλαγής γνώμης (εξαίρεση από το δικαίωμα υπαναχώρησης 14 ημερών, ν. 2251/1994 & Οδηγία 2011/83/ΕΕ). Η νόμιμη εγγύηση 2 ετών για ελαττώματα ισχύει κανονικά.",
        rules5: "<strong>Επικοινωνία.</strong> Για πλήρεις όρους χρήσης και πολιτική απορρήτου, επικοινωνήστε μαζί μας από την καρτέλα <a href=\"#\" data-info-go=\"support\">Υποστήριξη</a>.",

        cartYourLoot: "Η λεία σου", cartTotalLabel: "Σύνολο", cartCheckoutBtn: "Ολοκλήρωση παραγγελίας",
        compareSpecs: "Προδιαγραφές", compareFps: "Απόδοση (FPS)", compareView: "Δες το",
        compareSub: "Προδιαγραφές και FPS, δίπλα-δίπλα", compareDiffHint: "Φωτίζονται όσα διαφέρουν", compareFpsTitle: "Απόδοση σε παιχνίδια (1080p)",
        compareAvgFps: "μέσα FPS", compareVerdict: "Συνολική διαφορά", compareViewName: "Δες το {name}",
        compareLead: "Το {name} δίνει κατά μέσο όρο {pct} FPS {cost}", compareCostMore: "με +{d}", compareCostLess: "και κοστίζει {d} λιγότερο", compareCostSame: "στην ίδια τιμή",
        compareTie: "Ουσιαστικά ίδια απόδοση — κρίνει η τιμή και τα κομμάτια",
        inVs: "Στο VS", vsRemove: "Αφαίρεση", vsGo: "Σύγκρινέ τα", vsPickSecond: "Πρόσθεσε αντίπαλο", vsClear: "Καθάρισε τη σύγκριση", vsPickSecondHint: "Διάλεξε ένα ακόμα PC",
        compareChange: "Άλλαξε αντίπαλο", compareChangeShort: "Αλλαγή", compareChangeTitle: "Διάλεξε PC για το PROJECT {no}", compareNoOthers: "Δεν υπάρχει άλλο PC για σύγκριση.",
        briefMore: "Περισσότερα ▾", briefLess: "Λιγότερα ▴",
        cartHintTitle: "Προστέθηκε στο καλάθι", cartHintText: "Το καλάθι σου είναι εδώ — πάτα όποτε είσαι έτοιμος.",

        // Toasts (login, email verification, wishlist, reviews, alerts)
        toastEmailVerified: "✅ Το email επιβεβαιώθηκε — πλήρης πρόσβαση", toastVerifyLinkBad: "Ο σύνδεσμος επιβεβαίωσης δεν ισχύει ή έχει λήξει",
        toastVerifyConnErr: "Σφάλμα σύνδεσης κατά την επιβεβαίωση", toastAlreadyVerifiedNoAction: "Ο λογαριασμός είναι ήδη επιβεβαιωμένος — δεν χρειάζεται κάτι",
        toastSecurityLinkBad: "Ο σύνδεσμος ασφαλείας δεν ισχύει ή έχει λήξει", toastConnError: "Σφάλμα σύνδεσης", toastVerifySendFail: "Δεν στάλθηκε το email επιβεβαίωσης",
        toastWelcomeBack: "Καλώς ήρθες πίσω, {name}", toastWelcomeNew: "Καλώς ήρθες, {name}", toastLoggedOut: "Αποσυνδέθηκες",
        toastLoginRequired: "Χρειάζεται σύνδεση", missionExpired: "Έληξε", toastReviewSent: "Η κριτική στάλθηκε — ευχαριστούμε!",
        toastEmailNoAt: "Λείπει το «@» από το email", toastAlertsOn: "Οι ειδοποιήσεις ενεργοποιήθηκαν", toastConnFailed: "Η σύνδεση απέτυχε", toastServerError: "Σφάλμα διακομιστή",
        toastWishRemoved: "Αφαιρέθηκε από τη wishlist", toastWishSaved: "Αποθηκεύτηκε στη wishlist",
        toastWishVerify: "⚠ Επιβεβαίωσε το email σου για να συγχρονίζεται η wishlist με τον λογαριασμό σου", toastWishSyncFail: "Ο συγχρονισμός απέτυχε — η wishlist κρατήθηκε μόνο σε αυτή τη συσκευή",
        // INSPECT: back face, FPS drawer, spec info, photo/wishlist hints
        fpsShow: "Δες τα FPS", fpsHide: "Κλείσε τα FPS", fpsPanelTitle: "Benchmarks παιχνιδιών (1080p)", fpsClose: "Κλείσιμο",
        fpsNoData: "Δεν υπάρχουν ακόμα μετρήσεις FPS.", fpsBest: "Κορυφαίο", fpsSetLow: "Ανταγωνιστικά / Low", fpsSetHigh: "High / Ultra",
        cpuPower: "Ισχύς CPU", gpuPower: "Ισχύς GPU", specInfoTitle: "Τι είναι: {key}",
        nextImage: "Επόμενη φωτογραφία", saveToWishlist: "Αποθήκευση στη wishlist",
        flavorS1: "Φτιαγμένο για μάχη, χτισμένο για να κυριαρχεί. Αυτό το μηχάνημα δεν ανταγωνίζεται — κατακτά.",
        flavorS2: "Οι θρύλοι δεν βρίσκονται. Συναρμολογούνται, κομμάτι-κομμάτι, ακριβώς εδώ.",
        flavorA1: "Ισορροπημένος πολεμιστής — αρκετά δυνατός για όποιο πεδίο μάχης κι αν του ρίξεις.",
        flavorA2: "Αξιόπιστη ισχύς για όσους παίρνουν το παιχνίδι τους στα σοβαρά.",
        flavorB1: "Κάθε θρύλος ξεκινά από κάπου. Ο δικός σου ξεκινά εδώ.",
        flavorB2: "Σταθερό, αξιόπιστο, έτοιμο να τρέξει. Το πρώτο βήμα στην αρένα.",
        classifiedBrief: ">// ΠΕΡΙΓΡΑΦΗ", inspectSystemBtn: "Επιθεώρηση συστήματος", cardBuyBtn: "Δες & αγόρασε", cardTabGames: "Τι παίζει", cardTabWhy: "Γιατί αυτό", cardGamesNote: "Ενδεικτικά FPS σε 1080p", condNew: "Καινούργιο", condUsed: "Μεταχειρισμένο", cardSeeBtn: "Δες λεπτομέρειες", addedToVs: "Προστέθηκε στο VS", compareBtn: "Σύγκριση",
        descFallback: "Αναλυτικές προδιαγραφές για αυτό το σύστημα.", taglineFallback: "Εξουσιοδοτημένη κατασκευή συστήματος", systemDetailsFallback: "Στοιχεία συστήματος",

        menuDashboard: "Πίνακας ελέγχου", menuSignOut: "Αποσύνδεση", menuSignIn: "Σύνδεση", menuRegister: "Εγγραφή",
        menuVerifyEmail: "Επιβεβαίωση email",
        // rankOperative/rankRecruit lived here and were written straight into the dossier for
        // anyone logged in. Ranks now come from the API's XP total, so their display names sit in
        // CONFIG.RANK_NAMES next to the rest of the ladder.
        unknownUser: "Άγνωστος χρήστης", agentFallback: "Πράκτορας",
        purchasedLabel: "Αγορασμένο",

        alertEnterEmail: "Συμπλήρωσε το email σου.",
        alertTokenAndPassword: "Συμπλήρωσε και τον κωδικό ανάκτησης και τον νέο κωδικό πρόσβασης.",
        toastResetSent: "📧 Αν υπάρχει λογαριασμός με αυτό το email, στάλθηκε κωδικός ανάκτησης",
        toastPasswordUpdated: "✅ Ο κωδικός ενημερώθηκε — συνδέσου με τον νέο",

        toastVerifyReminder: "⚠ Επιβεβαίωσε το email σου για να ξεκλειδώσεις wishlist, επιτεύγματα & ψηφοφορία",
        toastCheckEmailToVerify: "📧 Έλεγξε το email σου για να επιβεβαιώσεις τον λογαριασμό σου",
        toastAlreadyVerified: "Το email σου είναι ήδη επιβεβαιωμένο",
        toastVerificationSent: "📧 Το email επιβεβαίωσης στάλθηκε — έλεγξε τα εισερχόμενά σου",
        // Cooldown πάνω στο "resend" — βλ. RESEND_COOLDOWN_MS στο js/modules/auth.js
        toastResendCooldown: "Περίμενε {s}s πριν ζητήσεις άλλο email",
        // Boot — βλ. BOOT_BUDGET_MS στο js/main.js
        bootWakingServer: "ΕΝΕΡΓΟΠΟΙΗΣΗ SERVER...", bootDataArrived: "Ο ΚΑΤΑΛΟΓΟΣ ΦΟΡΤΩΘΗΚΕ",
        dossierResendBtn: "ΕΠΑΝΑΠΟΣΤΟΛΗ EMAIL", dossierResendCountdown: "ΕΠΑΝΑΠΟΣΤΟΛΗ ΣΕ {s}s",

        alertBothFields: "Προσοχή: Συμπλήρωσε όνομα χρήστη και κωδικό", alertInvalidCreds: "Λανθασμένα στοιχεία σύνδεσης",
        alertAllFieldsRecruit: "Προσοχή: Όλα τα πεδία είναι υποχρεωτικά", alertRegistrationFailed: "Η εγγραφή απέτυχε",
        alertSoldOut: "Εξαντλήθηκε!", alertCartEmpty: "Το καλάθι είναι άδειο!", alertMaxCompare: "Μέγιστο 2 συστήματα στη σύγκριση",
        // Badges αποθέματος — κάρτα (renderCard) και inspect (gallery.js)
        lampMany: "{n} διαθέσιμα", lampLast: "Τελευταίο τεμάχιο", lampSoon: "Έρχεται σύντομα",
        stockIn: "ΔΙΑΘΕΣΙΜΟ", stockLow: "ΛΙΓΑ ΚΟΜΜΑΤΙΑ: {n}", stockLast: "ΜΟΝΟ 1 ΤΕΜΑΧΙΟ", stockOut: "ΕΞΑΝΤΛΗΘΗΚΕ", stockSoon: "ΣΥΝΤΟΜΑ",
        cartEmpty: "ΤΟ ΚΑΛΑΘΙ ΕΙΝΑΙ ΑΔΕΙΟ", cartRemove: "Αφαίρεση",
        addToCartBtn: "Στο καλάθι", flipToSpecs: "Δες τα specs", flipToFront: "Πίσω στην κάρτα",
        alertComingSoon: "Έρχεται σύντομα — δεν είναι ακόμα διαθέσιμο", alertStockLimit: "Έχεις ήδη στο καλάθι όσα κομμάτια υπάρχουν",
        missionPromptCode: "Γράψε τον κωδικό που θα βρεις μέσα στο κουτί του PC σου.",
        missionCodeTitle: "Γράψε κριτική", missionCodeBtn: "Έλεγχος κωδικού", missionCodeEmpty: "Γράψε πρώτα τον κωδικό.", missionCodeInvalid: "❌ Ο κωδικός δεν βρέθηκε. Έλεγξέ τον και ξαναδοκίμασε.",
        missionExpiredAlert: "Ο κωδικός έληξε (ισχύει 14 ημέρες από την παράδοση). Αν έχεις θέμα με το PC σου, γράψε το από τη σελίδα της παραγγελίας σου ή από τις Πληροφορίες.",
        connectionErrorAlert: "⚠️ Σφάλμα σύνδεσης!\nΟ διακομιστής δεν ανταποκρίνεται.",
        alertAllFieldsReview: "Προσοχή: Όλα τα πεδία είναι υποχρεωτικά", alertTransmissionFailed: "Η αποστολή απέτυχε",
        alertServerError: "Σφάλμα διακομιστή", alertSelectErrorProtocol: "⚠️ Προσοχή: Επίλεξε έγκυρο πρωτόκολλο σφάλματος.",
        loreFallback: "Πάτα το μεγάλο κουμπί για να δεις όλες τις φωτογραφίες, κάθε εξάρτημα και τις επιπλέον επιλογές.",
        backToPacksBtn: "Πίσω στα packs",

        // Checkout (js/modules/checkout.js)
        coTitle: "Ολοκλήρωση παραγγελίας",
        coDemoNotice: "Δοκιμαστική λειτουργία: οι παραγγελίες είναι demo. Δεν γίνεται καμία πραγματική αγορά, χρέωση ή αποστολή αυτή τη στιγμή.",
        coContact: "Στοιχεία", coFirst: "Όνομα", coLast: "Επώνυμο", coPhone: "Κινητό τηλέφωνο", coEmail: "Email",
        coDelivery: "Παράδοση",
        coMethodCourier: "Courier", coMethodCourierSub: "σε όλη την Ελλάδα",
        coMethodHand: "Χέρι με χέρι", coMethodHandSub: "Θεσσαλονίκη",
        coMethodBoxnow: "BOX NOW", coMethodBoxnowSub: "σε locker",
        coAddress: "Διεύθυνση (οδός, αριθμός)", coPostcode: "Τ.Κ.", coCity: "Πόλη",
        coArea: "Περιοχή", coAreaPick: "Διάλεξε περιοχή", coHandNote: "Παραδίδω ο ίδιος, μόνο σε αυτές τις περιοχές της Θεσσαλονίκης:",
        coLocker: "BOX NOW locker (διεύθυνση ή κωδικός)", coLockerNote: "Θα επιβεβαιώσουμε ότι το κουτί του PC χωράει στο locker.",
        coInvoiceLabel: "Παραστατικό", coReceipt: "Απόδειξη", coInvoice: "Τιμολόγιο", coVat: "ΑΦΜ", coTaxOffice: "ΔΟΥ", coCompany: "Επωνυμία",
        coNotes: "Σημειώσεις (προαιρετικά)",
        coSummary: "Σύνοψη", coTotal: "Σύνολο",
        coShipPayNote: "Μεταφορικά και τρόπος πληρωμής συμφωνούνται στο WhatsApp μετά την καταχώρηση.",
        coTermsAccept: "Αποδέχομαι τους όρους αγοράς", coTermsRead: "Διάβασε τους όρους",
        coAdult: "Είμαι 18 ετών ή άνω, ή έχω τη συγκατάθεση γονέα ή κηδεμόνα",
        coSubmit: "Καταχώρηση παραγγελίας", coSubmitDemo: "Καταχώρηση demo παραγγελίας",
        coErr_name: "Συμπλήρωσε όνομα και επώνυμο.", coErr_phone: "Βάλε ένα ελληνικό τηλέφωνο, 10 ψηφία.", coErr_email: "Βάλε ένα σωστό email.",
        coErr_address: "Συμπλήρωσε τη διεύθυνση.", coErr_postcode: "Ο Τ.Κ. έχει 5 ψηφία.", coErr_city: "Συμπλήρωσε την πόλη.",
        coErr_area: "Διάλεξε μία από τις περιοχές παράδοσης.", coErr_locker: "Γράψε σε ποιο BOX NOW locker το θέλεις.", coErr_method: "Διάλεξε τρόπο παράδοσης.",
        coErr_vatNumber: "Το ΑΦΜ έχει 9 ψηφία.", coErr_invoice: "Για τιμολόγιο χρειάζονται ΔΟΥ και επωνυμία.",
        coErr_terms: "Για να συνεχίσεις, αποδέξου τους όρους αγοράς.", coErr_adult: "Επιβεβαίωσε την ηλικία ή τη συγκατάθεση γονέα.",
        coErr_items: "Κάτι στο καλάθι δεν ισχύει πια. Έλεγξέ το και ξαναδοκίμασε.", coErr_coupon: "Το κουπόνι δεν ισχύει πια.",
        coErrSoldOut: "Μόλις εξαντλήθηκε: {name}. Αφαίρεσέ το από το καλάθι.",
        coErrNotOrderable: "Κάποιο σύστημα στο καλάθι δεν μπορεί να παραγγελθεί τώρα (έρχεται σύντομα ή είναι πρώτα για μέλη).",
        coErrCouponAccount: "Συνδέσου για να χρησιμοποιήσεις κουπόνι.", coErrCouponUsed: "Το κουπόνι μόλις χρησιμοποιήθηκε.",
        coErrStale: "Το «{name}» μπήκε στο καλάθι από παλιότερη έκδοση του site. Αφαίρεσέ το και πρόσθεσέ το ξανά.",
        coErrNetwork: "Δεν ήταν δυνατή η σύνδεση. Δοκίμασε ξανά.", coErrRate: "Πολλές προσπάθειες από αυτή τη σύνδεση. Δοκίμασε σε λίγο.",
        coDoneTitle: "Η παραγγελία καταχωρήθηκε", coDoneDemoTitle: "Η demo παραγγελία καταχωρήθηκε",
        coDoneNumber: "Αριθμός παραγγελίας",
        coDoneText: "Κράτα αυτόν τον αριθμό και στείλε μας στο WhatsApp για να κανονίσουμε πληρωμή και παράδοση.",
        coDoneDemoText: "Είναι δοκιμαστική: δεν θα χρεωθείς και δεν θα σταλεί τίποτα.",
        coWaBtn: "Συνέχεια στο WhatsApp", coDoneClose: "Κλείσιμο", coViewOrder: "Δες την παραγγελία",

        // My order (js/modules/order-page.js)
        ordTitle: "Η παραγγελία μου", ordNotFound: "Δεν βρέθηκε η παραγγελία. Έλεγξε ότι άνοιξες ολόκληρο το link από το email.",
        ordSt_new: "Καταχωρήθηκε", ordSt_paid: "Πληρώθηκε", ordSt_building: "Σε κατασκευή", ordSt_packed: "Πακεταρίστηκε",
        ordSt_shipped: "Στάλθηκε", ordSt_delivered: "Παραδόθηκε", ordSt_completed: "Ολοκληρώθηκε", ordSt_cancelled: "Ακυρώθηκε",
        ordTracking: "Αριθμός αποστολής", ordItems: "Συστήματα", ordDelivery: "Παράδοση",
        ordCancelHeading: "Ακύρωση", ordCancelNote: "Μπορείς να ακυρώσεις όσο η παραγγελία δεν έχει πακεταριστεί. Το σύστημα ξαναγίνεται διαθέσιμο.",
        ordCancelBtn: "Ακύρωση παραγγελίας", ordCancelConfirm: "Να ακυρωθεί η παραγγελία;", ordCancelled: "Η παραγγελία ακυρώθηκε",
        ordCancelTooLate: "Η παραγγελία έχει ήδη προχωρήσει και δεν ακυρώνεται από εδώ. Στείλε μας στο WhatsApp.",
        ordAfterHeading: "Μετά την παραλαβή",
        ordReturnNote: "Επιστροφή μπορείς να ζητήσεις έως {date}.", ordProblemNote: "Αν κάτι δεν πάει καλά με το PC, η εγγύηση ισχύει έως {date}.",
        ordReturn: "Επιστροφή", ordProblem: "Έχω πρόβλημα",
        ordReturnLabel: "Γιατί θέλεις να το επιστρέψεις;", ordProblemLabel: "Τι πρόβλημα έχει το PC;",
        ordMessagePlaceholder: "Γράψε μας με δικά σου λόγια…", ordSend: "Αποστολή", ordBack: "Πίσω",
        ordMessageShort: "Γράψε λίγα λόγια για να μπορέσουμε να βοηθήσουμε.", ordRequestSent: "Το αίτημά σου στάλθηκε. Θα επικοινωνήσουμε σύντομα.",
        ordRequestNotAllowed: "Έχεις ήδη ανοιχτό αίτημα αυτού του είδους, ή η προθεσμία έχει λήξει.",
        ordRequests: "Τα αιτήματά σου", ordReqOpen: "Σε εξέταση", ordReqDone: "Ολοκληρώθηκε",
        ordWaBtn: "Μίλα μαζί μας στο WhatsApp", ordWaMsg: "Γεια σας! Γράφω για την παραγγελία {number}.",
        coWaMsg: "Γεια σας! Έκανα την παραγγελία {number} στο PHOENIX CODEX (σύνολο {total}). Πώς προχωράμε με την πληρωμή και την παράδοση;"
    },
    en: {
        sideSettings: "System Settings", sideInfo: "Information: warranty, terms, support",
        sideWheel: "Daily Spin", sideLang: "Toggle Language", sideSocial: "Social Networks", sideDiscord: "Discord",
        mascotAdminTitle: "The admin is waiting for you!", mascotAdminText: "Tap below to message them on WhatsApp.", mascotAdminGo: "Go to WhatsApp",
        finderCardTitle: "Didn't find what you want?", finderCardText: "Tell me how much you want to spend and I'll show you the PCs that suit you.", finderBtn: "Find me a PC", finderTalk: "Talk to us",
        finderHintTitle: "Not sure which one to get?", finderHintText: "Tell me your budget and I'll find the ones that suit you.",
        sideQr: "QR for your phone", qrTitle: "Open it on your phone", qrText: "Scan the code with your phone's camera and the site opens there.",
        qrCopy: "Copy link", qrShare: "Share", qrLoading: "Loading…", qrFailed: "The QR code didn't load. Copy the link below instead.",
        sideInstagram: "Instagram", sideDropAlerts: "Drop Alerts", sideReviews: "Reviews", sideTerminal: "Terminal",
        termHint: "Type 'help' or tap a command below.", termHelpHead: "AVAILABLE COMMANDS:",
        termH_help: "this list", termH_theme: "night / day", termH_color: "the site's theme (look)",
        termH_sound: "sound on / off", termH_lang: "language el / en", termH_vote: "the vote right now",
        termH_cart: "what's in the cart", termH_tour: "replay the tour", termH_clear: "clear the screen", termH_exit: "close", ramRushFailed: "The game did not load. Try again.",
        termThemeUsage: "Usage: theme night | day | auto", termThemeSet: "Mode: {mode}",
        termMode_night: "NIGHT", termMode_day: "DAY", termMode_auto: "AUTO (follows the clock)",
        termColorList: "Pick a theme (🔒 = locked):", termColorSet: "Theme: {name}",
        termColorUnknown: "Unknown theme. Try: {list}",
        termSoundUsage: "Usage: sound on | off", termSoundOn: "Sound: ON", termSoundOff: "Sound: OFF",
        termLangUsage: "Usage: lang el | en", termLangSet: "Language: {lang}",
        termVoteCount: "{votes} / {target} votes", termVoteTime: "Closes in {time}", termVoteVoted: "You have already voted.",
        termCartEmpty: "The cart is empty.", termCartTotal: "TOTAL: {total}", termTour: "Starting the tour...",
        termUnknown: "Unknown command: {cmd}. Type 'help'.", termDidYouMean: "Did you mean '{cmd}'?",
        termWhoami: "Identity: CODEX.",
        termSudo: "Nice try, agent. You are not in the sudoers file. This incident will be reported. (Kidding.)",
        termLsHead: "projects/", termLsEmpty: "(empty — the systems are still loading)",
        termRm1: "Deleting / ...", termRm2: "Removed /boot ... /usr ... /home ... /opt/codex ...", termRm3: "Just kidding. Nothing was lost. The Codex is not that easy to delete.", termRmNope: "rm: permission denied.",
        termMatrixOn: ">> WAKE UP, AGENT.", termMatrixOff: ">> BACK TO REALITY.",

        reviewsLabel: "REVIEWS", writeReviewBtn: "[+] WRITE REVIEW",
        profileBtnAria: "Profile", rcRatingLabel: "Rating (1 to 5)", missionReasonLabel: "What is wrong",
        reviewsVerified: "Verified purchase", reviewsDeliveries: "{n} deliveries",
        reviewsVerifiedNote: "Reviews with a ✓ were written with a code that comes only inside the PC's box.", cartLabel: "CART",
        packGaming: "GAMING", packStreaming: "STREAMING", packCoding: "CODING",
        armoryLocked: "ARMORY LOCKED", voteProgressLabel: "PROGRESS",
        vsModeReady: "VS MODE READY", vsHalf: "1/2 · ADD ONE MORE", vsAddOne: "Pick one more system to compare them", chatTop: "Buying help", chatBtn: "Sniffy · Buying help", chatBack: "BACK",

        extrasLabel: "EXTRAS", inspectTabLore: "DESCRIPTION",
        storageLabel: "Storage Expansion", storageOptStandard: "Standard (No Extra)",
        storageOptHdd: "+ 1TB HDD", storageOptSsd: "+ 1TB SSD",

        proConfigTitle: "Pro Configuration",
        proConfigInfoTitle: "What Pro Configuration includes",
        proConfigInfoText: "The system ships already tuned by us, ready to use:<br><br>✓ <strong>XMP/EXPO enabled</strong> — your RAM runs at its rated speed instead of the downclocked default.<br>✓ <strong>Startup cleanup</strong> — unnecessary startup programs removed for a faster boot.<br>✓ <strong>High Performance power plan</strong> — the high performance profile enabled in power settings.<br>✓ <strong>Windows ads removed</strong> — suggested content and promotional notifications turned off.<br><br><em>None of these changes affect your system warranty.</em>",

        paintTitle: "Custom Paint",
        paintLeadTime: "⏱ Preparation time: +{hours} hours for the paint to cure properly (+2–3 working days on delivery).",
        paintNoReturnText: "⚠ Personalised product: built to your own specification. Under Greek law 2251/1994 and EU Directive 2011/83/EU, made-to-order goods are <strong>exempt from the 14-day right of withdrawal</strong>. The <strong>2-year statutory warranty against defects still applies in full</strong>.",
        paintDeclineBtn: "CANCEL", paintAcceptBtn: "ACCEPT & APPLY",

        priceBaseLabel: "Base", priceTotalLabel: "Total",
        cartOptStandard: "Standard",

        wheelTitle: "SPIN THE WHEEL", wheelLegendTitle: "POSSIBLE REWARDS",
        rewardInferno: "INFERNO THEME", rewardCoupon: "5% COUPON",

        trustWarrantyTitle: "2-YEAR LEGAL WARRANTY",
        trustWarrantyText: "Every system is covered by the 2-year statutory warranty against defects, in accordance with current consumer protection law.",
        trustReturnTitle: "14-DAY RIGHT OF WITHDRAWAL",
        trustReturnText: "You have the right to withdraw within 14 calendar days of receipt, without justification, in accordance with EU distance-selling law. Exception: custom paint, which is made to order.",
        trustShippingTitle: "GR SHIPPING",
        trustShippingText: "Secure packaging and delivery across Greece, with a full functionality check before shipping.",

        settingsTitle: "SYSTEM PREFERENCES", themeLabel: "THEME", themeFree: "Free", themeWheel: "Daily wheel", themeRank: "Elite Agent · 700 XP", themeSecret: "Secret", themeNeon: "Neon", themeGroupFree: "Free", themeGroupEarned: "To win", themeCleanTag: "Clean · high contrast",
        settingsSound: "Sound & music", settingsLanguage: "Language", settingsReplayTour: "Replay the tour",
        themesLockedNote: "What you win stays on your account (sign-in required).", colorsSpinBtn: "Spin the wheel",
        toastThemeLocked: "Locked theme.", toastThemeWheel: "{name} is locked — spin the Daily Wheel to unlock it.", toastThemeRank: "{name} is locked — it unlocks at rank {rank}.", toastThemeRankAny: "{name} is locked — it unlocks as you rank up on your profile.",
        rankUpToast: "NEW RANK: {rank}",
        cardExtraFrom: "from +{price}", extraLocked: "Not available on this system", rankLadderTitle: "Ranks", rankInfoTitle: "How ranks work", rankStepNow: "NOW", rankStepLeft: "{n} XP to go", rankStepSpins: "+{n} spins",
        rankInfoIntro: "Every achievement you unlock gives XP, and XP raises your rank.",
        rankInfoXp: "Earn XP from achievements: confirm your email, save systems to your wishlist, vote, write a review and more.",
        rankInfoRank: "Each rank has an XP threshold. The bar shows how far you are from the next one.",
        rankInfoSpins: "Some ranks give bonus wheel spins. They are saved for you and used after your 3 daily attempts, without delaying them.",
        rankInfoColors: "Elite Agent (700 XP) unlocks the Arctic theme, which you can only get this way, never on the wheel.",
        specInThis: "In this system", specWhatLabel: "What it does", specNoteLabel: "About this one",
        specName: { cpu: "Processor (CPU)", gpu: "Graphics card (GPU)", ram: "Memory (RAM)", ssd: "Storage (SSD)", mobo: "Motherboard", psu: "Power supply (PSU)", case: "Case" },
        specWhat: {
            cpu: "The computer's brain: it runs your programs and the logic of every game. More cores help with streaming, editing and many programs open at once.",
            gpu: "It draws the picture you see. It is the part that decides most how many FPS you get in games, and at what resolution.",
            ram: "Fast working memory: it holds whatever is running right now. 16 GB runs today's games comfortably; 32 GB helps with streaming and editing.",
            ssd: "Where Windows, your games and your files live. A fast NVMe drive means a quick start-up and short loading screens.",
            mobo: "The board that connects every part. It decides what can be added later: memory, drives, USB ports, Wi-Fi.",
            psu: "It powers every part, steadily and safely. A good power supply protects the system and leaves room for an upgrade.",
            case: "The box that holds and protects every part. Good airflow keeps the system cool and quiet, and leaves room for upgrades."
        },
        rankInfoBadge: "Your rank shows as a badge on your profile and next to your name on the reviews you write while signed in.",
        rankInfoOnce: "Each reward is given once — the first time you reach that rank.", rankUpSpins: "+{n} wheel spins", rankUpColor: "{name} theme",
                konamiFound: "↑↑↓↓←→←→BA — SECRET THEME: PHANTOM",
                closeLabel: "Close",

        // Combined Information window (index.html #info-modal): Warranty & Returns / Terms / Support
        infoTitle: "Information", infoTabReturns: "Warranty & Returns", infoTabTerms: "Terms", infoTabSupport: "Support",
        returnHowTitle: "How to return an item",
        returnHowText: "Press “Return” and your email app opens with a ready-made message. Fill in the details and send it within 14 days of receiving the item; we'll reply with the next steps.",
        returnBtn: "Return", returnCopyBtn: "Copy email", returnCopied: "Email copied",
        returnMailSubject: "Return request — PHOENIX CODEX",
        returnMailBody: "Hello,\n\nI would like to return an item.\n\nName:\nSystem (PC):\nDate received:\nReason for return:\n\nThank you",
        returnMailBodyCode: "Hello,\n\nI would like to return an item.\n\nSystem: {pc}\nBox code: {code}\nReason: {reason}\n\nName:\nDate received:\n\nThank you",
        supportFaqTitle: "PC picking help", supportFaqText: "Tell us what you do or your budget and we take you to the right system",
        findAsk: "Up to how much would you spend?", findUpTo: "Up to €{max}", findAny: "Whatever it takes", findCount: "{n} systems", findCountOne: "1 system",
        findFits: "{n} fit you:", findFitsOne: "1 fits you:", findSee: "See it", findVs: "Compare the top two", findMore: "See {n} more",
        findNone: "No system is available right now. See what is coming soon in LIVE DROPS.", findSeeAll: "See the systems",
        budgetUnder: "Up to €{max}", budgetOver: "Over €{min}", budgetClear: "Clear the filter",
        supportEmailTitle: "Email us", supportCodeTitle: "Got a code from the box?",
        supportCodeText: "Write a review for your PC with the code from its box; it is valid for 14 days from delivery.",

        newsletterTitle: "DROP ALERTS", newsletterDesc: "Get notified the moment a new PC drops or a vote starts.", newsletterBtn: "ACTIVATE ALERTS",
        reviewCodeTitle: "VERIFIED REVIEW", reviewCodeBtn: "SUBMIT TRANSMISSION", rcUserPlaceholder: "Agent Name", rcTextPlaceholder: "System performance...",

        missionTitle: "HOW'S YOUR NEW RIG?", missionWindowLabel: "Window closes in",
        missionKeepTitle: "Everything works", missionKeepText: "Keep your system and tell others how it runs.",
        missionKeepBtn: "WRITE A REVIEW",
        missionReportTitle: "Something's not right?", missionReportText: "Pick what's wrong and your email app opens with a ready-made return message.",
        missionSelectReason: "Choose the problem...", missionReason1: "FPS lower than advertised", missionReason2: "Hardware defect / won't start",
        missionReason3: "Specs don't match the listing", missionReason4: "Something else",
        missionReturnBtn: "START A RETURN",

        loginTitle: "AGENT SIGN-IN", usernamePlaceholder: "USERNAME", passwordPlaceholder: "PASSWORD",
        loginBtn: "AUTHENTICATE", lostAccessLink: "[ LOST ACCESS? ]",

        dossierProfileLabel: "[AGENT PROFILE]", dossierOrdersHeading: "My orders", dossierNoOrders: "No orders yet.", dossierNoOrdersSub: "Start shopping and your orders will show up here.", dossierJourney: "Your journey begins here",
        dossierWishlistHeading: "Wishlist", dossierWishlistSub: "(SAVED SYSTEMS)", dtabOrders: "Orders", dtabWishlist: "Wishlist", dtabAchievements: "Achievements", dtabRanks: "Ranks",
        dossierAchievementsHeading: "Achievements", dossierSignIn: "> SIGN IN", dossierRegister: "> REGISTER", dossierSignOut: "SIGN OUT",
        dossierNoTargets: "> NO TARGETS LOCKED.", dossierRemoveTarget: "Remove from wishlist",

        // Agent progression. Rank display names live in CONFIG.RANK_NAMES, not here — the API
        // reports a rank by id and the config holds only its presentation.
        achUnlocked: "UNLOCKED", achLocked: "LOCKED", achNext: "Next goal", achSecret: "Secret", achUnlockedPrefix: "ACHIEVEMENT UNLOCKED",
        xpToNextRank: "{xp} XP → {next} XP for {rank}", xpMaxRank: "{xp} XP — max rank",
        chipWishlist: "WISHLIST", chipAchievements: "ACHIEVEMENTS", chipInCart: "IN CART",
        achViewAll: "VIEW ALL RECORDS",

        signupTitle: "AGENT REGISTRATION", emailPlaceholder: "EMAIL",
        regSubscribeLabel: "🔔 I WANT NOTIFICATIONS FOR NEW DROPS", signupBtn: "REGISTER",

        forgotTitle: "RECOVERY PROTOCOL", forgotBtn: "SEND TOKEN",
        resetTitle: "NEW CREDENTIALS", resetTokenPlaceholder: "Token", resetNewPassPlaceholder: "New Password", resetBtn: "UPDATE SYSTEM",

        achievementsTitle: "AGENT RECORD", compareTitle: "VS MODE",
        // The body text moved to SiteConfig.voteInfoText (admin-editable) — only the modal's title
        // stays a translation-file string, see openVoteInfo() in js/modules/vote.js.
        voteInfoTitle: "HOW IT WORKS",
        // VOTE tab (js/modules/vote.js) — one card, one button per state
        voteStatus_none: "NO VOTE RUNNING", voteStatus_upcoming: "COMING SOON", voteStatus_open: "VOTING OPEN",
        voteStatus_unlocked: "UNLOCKED", voteStatus_closed: "FINISHED", voteStatus_loading: "LOADING...",
        voteHowItWorks: "How it works", voteNoneTitle: "No vote right now",
        voteMsgNone: "The next community drop is on its way. Want to be the first to know when voting opens?",
        voteStampSale: "In Live Drops", voteStampSoon: "Coming soon", voteStampSold: "Sold", voteStampGone: "Not available", voteGoneNext: "The next one is on its way.", voteNotifyNext: "Tell me about the next one",
        voteWon: "The community unlocked it with {n} votes!", voteWonOne: "The community unlocked it with 1 vote!", voteEnded: "The vote is over.", voteSoldNext: "This one found a home, the next is on its way.",
        voteEstPrice: "~{price} · estimate", votePriceTbd: "Price: coming soon",
        voteCount: "{n} / {target} votes", voteRemainingOne: "1 vote to go", voteRemainingMany: "{n} votes to go",
        voteOpensIn: "Opens in {time}", voteClosesIn: "Closes in {time}",
        voteNotifyBtn: "Notify me", voteLoginBtn: "Sign in to vote", voteVerifyBtn: "Verify your email",
        voteCastBtn: "Vote · +50 XP", voteDoneBtn: "✓ Your vote counts", voteSeeLiveBtn: "See it in Live Drops",
        voteHelpUpcoming: "You can vote as soon as voting opens.",
        voteHelpGuest: "Free account · 1 vote per agent.", voteSignupLink: "Sign up",
        voteHelpVerify: "Your vote unlocks once you verify your email.",
        voteHelpCan: "1 vote per agent — it counts straight away.",
        voteHelpVoted: "Bring others in to unlock it faster.", voteShareLink: "Share",
        voteToastCounted: "Your vote counts!", voteToastAlready: "You've already voted on this drop.",
        voteToastFailed: "Your vote didn't go through — try again in a moment.",
        voteUnlockedToast: "🔓 {name} is unlocked — it's in Live Drops!",
        voteShareText: "Vote to unlock {name} at PHOENIX CODEX!", linkCopied: "Link copied",
        voteInfoDefault: "Community drops: the network votes to unlock a mystery PC.\n\n1. Voting opens on the date shown.\n2. Every signed-in agent with a verified email gets one vote.\n3. Reach the target before time runs out and the PC unlocks — it goes straight to Live Drops, ready to order.\n4. If time runs out first, the PC still comes to Live Drops when voting closes.",
        communityDropBadge: "COMMUNITY DROP",
        // Wheel + coupons (wheel.js, dashboard, cart)
        wheelSpinsLeft: "SPINS LEFT: {n}/{max}", wheelBonusSpins: " · +{n} BONUS", wheelLoginRequired: "Sign in to spin the wheel.",
        wheelGuestLine: "SIGN IN TO SPIN · 3 SPINS A DAY", wheelVerifyLine: "VERIFY YOUR EMAIL TO SPIN",
        authNoAccount: "No account yet?", authSignupLink: "Sign up", authHaveAccount: "Already an agent?", authLoginLink: "Sign in",
        wheelError: "The wheel didn't respond — try again in a moment.", wheelNoSpins: "No spins left — next in {time}.",
        wheelSkinNew: "> THEME {name} UNLOCKED — APPLIED TO THE SITE.", wheelSkinAgain: "> YOU ALREADY HAD THEME {name} — RE-APPLIED.",
        wheelCouponWon: "> YOU WON A -{p}% COUPON: {code} — valid until {until}. It's in your profile and your cart.",
        wheelCouponToast: "🎟 You won a -{p}% coupon!", wheelBlank: "> NOTHING THIS TIME — TRY AGAIN.", wheelBlankLast: "> NOTHING THIS TIME — NO SPINS LEFT.",
        dossierCouponsHeading: "Coupons", dossierNoCoupons: "> No coupons yet — win one on the Daily Wheel.",
        couponUsed: "Used", couponValidUntil: "Valid until {until}", couponCopy: "Copy code", couponCopied: "Code {code} copied",
        cartCouponLabel: "Coupon", cartCouponNone: "No coupon", cartCouponLine: "Coupon discount (-{p}%)",
        // Heading over the card (renderStageHeading in catalog.js)
        stageLive: "Available systems", stagePromise: "Ready-built PCs · with warranty · 14-day returns", stageStarter: "Choose a pack", stagePack: "{pack} pack", stageVote: "Community vote",
        packGamingDesc: "Esports and heavy AAA games", packStreamingDesc: "Play and stream at the same time", packCodingDesc: "Development, many windows, quiet",
        packSoon: "Coming soon",
        stageCountOne: "1 system", stageCountMany: "{n} systems", stageEmpty: "No systems here yet — more are on the way.",
        stageEmptyFilter: "No ready-made system in this budget. Want something stronger? I build custom — talk to me.", stageCustomBtn: "Talk to me",
        membersOnlyBadge: "MEMBERS FIRST UNTIL {until}", membersOnlyBtn: "Sign in for member access",
        membersOnlyAlert: "Until {until} only members can order this — sign in to get it first.",
        voteHelpUnlockedMembers: "Members first until {until}, then everyone · 1 unit.",

        rules1: "<strong>Orders.</strong> Your order is registered on the site and gets a number; the system is held for you and is not sold to anyone else. Payment and shipping are agreed with you on WhatsApp. You can cancel from the order page until it is packed.",
        rules2: "<strong>Prices.</strong> Prices include VAT unless stated otherwise.",
        rules3: "<strong>Returns & warranty.</strong> A 14-day right of withdrawal and a 2-year statutory warranty apply — see the <a href=\"#\" data-info-go=\"returns\">Warranty & Returns</a> tab.",
        rules4: "<strong>Custom paint.</strong> Paint is made to order from your own choice. It cannot be returned for change of mind (exempt from the 14-day right of withdrawal under Greek law 2251/1994 & EU Directive 2011/83/EU). The 2-year statutory warranty against defects still applies in full.",
        rules5: "<strong>Contact.</strong> For full terms of use and our privacy policy, please contact us from the <a href=\"#\" data-info-go=\"support\">Support</a> tab.",

        cartYourLoot: "YOUR LOOT", cartTotalLabel: "TOTAL", cartCheckoutBtn: "CHECKOUT",
        compareSpecs: "SPECS", compareFps: "PERFORMANCE (FPS)", compareView: "VIEW",
        compareSub: "Specs and FPS, side by side", compareDiffHint: "Differences are lit", compareFpsTitle: "In-game performance (1080p)",
        compareAvgFps: "avg FPS", compareVerdict: "Overall difference", compareViewName: "View {name}",
        compareLead: "{name} gives {pct} FPS on average {cost}", compareCostMore: "for +{d}", compareCostLess: "and costs {d} less", compareCostSame: "at the same price",
        compareTie: "Practically the same performance — price and parts decide",
        inVs: "IN VS", vsRemove: "REMOVE", vsGo: "Compare them", vsPickSecond: "Add an opponent", vsClear: "Clear the comparison", vsPickSecondHint: "Pick one more PC",
        compareChange: "Change opponent", compareChangeShort: "Change", compareChangeTitle: "Pick a PC for PROJECT {no}", compareNoOthers: "There's no other PC to compare.",
        briefMore: "MORE ▾", briefLess: "LESS ▴",
        cartHintTitle: "ADDED TO CART", cartHintText: "Your cart is right here — tap it whenever you're ready.",

        toastEmailVerified: "✅ EMAIL VERIFIED — FULL ACCESS UNLOCKED", toastVerifyLinkBad: "VERIFICATION LINK INVALID OR EXPIRED",
        toastVerifyConnErr: "CONNECTION ERROR DURING VERIFICATION", toastAlreadyVerifiedNoAction: "THIS ACCOUNT IS ALREADY VERIFIED — NO ACTION NEEDED",
        toastSecurityLinkBad: "INVALID OR EXPIRED SECURITY LINK", toastConnError: "CONNECTION ERROR", toastVerifySendFail: "FAILED TO SEND VERIFICATION EMAIL",
        toastWelcomeBack: "WELCOME BACK, AGENT {name}", toastWelcomeNew: "WELCOME AGENT: {name}", toastLoggedOut: "AGENT DISCONNECTED",
        toastLoginRequired: "ACCESS DENIED. LOGIN REQUIRED.", missionExpired: "EXPIRED", toastReviewSent: "TRANSMISSION SUCCESSFUL",
        toastEmailNoAt: "SYNTAX ERROR: MISSING '@' SYMBOL", toastAlertsOn: "DROP ALERTS ACTIVATED", toastConnFailed: "CONNECTION FAILED", toastServerError: "SERVER ERROR",
        toastWishRemoved: "TARGET REMOVED FROM WISHLIST", toastWishSaved: "TARGET LOCKED: SAVED TO PROFILE",
        toastWishVerify: "⚠ VERIFY YOUR EMAIL TO SYNC WISHLIST TO YOUR ACCOUNT", toastWishSyncFail: "WISHLIST SYNC FAILED — SAVED LOCALLY ONLY",
        fpsShow: "SHOW FPS", fpsHide: "CLOSE FPS", fpsPanelTitle: "GAME BENCHMARKS (1080p)", fpsClose: "CLOSE",
        fpsNoData: "No benchmark data available yet.", fpsBest: "BEST", fpsSetLow: "Competitive / Low", fpsSetHigh: "High / Ultra",
        cpuPower: "CPU POWER", gpuPower: "GPU POWER", specInfoTitle: "{key} INFO",
        nextImage: "Next image", saveToWishlist: "Save to wishlist",
        flavorS1: "Forged for war, built to dominate. This rig doesn't compete — it conquers.",
        flavorS2: "Legends aren't found. They're assembled, component by component, right here.",
        flavorA1: "A balanced warrior — strong enough for any battlefield you throw at it.",
        flavorA2: "Reliable power for those who take their game seriously.",
        flavorB1: "Every legend starts somewhere. This is where yours begins.",
        flavorB2: "Solid, dependable, ready to run. The first step into the arena.",
        classifiedBrief: ">// DESCRIPTION", inspectSystemBtn: "INSPECT SYSTEM", cardBuyBtn: "See & buy", cardTabGames: "Games", cardTabWhy: "Why this one", cardGamesNote: "Indicative FPS at 1080p", condNew: "New", condUsed: "Used", cardSeeBtn: "See details", addedToVs: "ADDED TO VS", compareBtn: "COMPARE",
        descFallback: "Detailed specifications for this system.", taglineFallback: "AUTHORIZED SYSTEM BUILD", systemDetailsFallback: "System Details",

        menuDashboard: "DASHBOARD", menuSignOut: "SIGN OUT", menuSignIn: "SIGN IN", menuRegister: "REGISTER",
        menuVerifyEmail: "VERIFY EMAIL",
        // Rank names moved to CONFIG.RANK_NAMES — see the note in the el block above.
        unknownUser: "UNKNOWN_USER", agentFallback: "AGENT",
        purchasedLabel: "PURCHASED",

        alertEnterEmail: "Please enter your email address.",
        alertTokenAndPassword: "Please enter both the recovery token and your new password.",
        toastResetSent: "📧 IF AN ACCOUNT EXISTS FOR THAT EMAIL, A RECOVERY TOKEN HAS BEEN SENT",
        toastPasswordUpdated: "✅ PASSWORD UPDATED — SIGN IN WITH YOUR NEW ONE",

        toastVerifyReminder: "⚠ VERIFY YOUR EMAIL TO UNLOCK WISHLIST, ACHIEVEMENTS & VOTING",
        toastCheckEmailToVerify: "📧 CHECK YOUR EMAIL TO VERIFY YOUR ACCOUNT",
        toastAlreadyVerified: "YOUR EMAIL IS ALREADY VERIFIED",
        toastVerificationSent: "📧 VERIFICATION EMAIL SENT — CHECK YOUR INBOX",
        // Cooldown on the "resend" button — see RESEND_COOLDOWN_MS in js/modules/auth.js
        toastResendCooldown: "WAIT {s}s BEFORE RESENDING",
        // Boot — see BOOT_BUDGET_MS in js/main.js
        bootWakingServer: "WAKING UP SERVER...", bootDataArrived: "CATALOGUE LOADED",
        dossierResendBtn: "RESEND EMAIL", dossierResendCountdown: "RESEND IN {s}s",

        alertBothFields: "SYSTEM ALERT: ENTER BOTH USERNAME & PASSWORD", alertInvalidCreds: "ACCESS DENIED: INVALID CREDENTIALS",
        alertAllFieldsRecruit: "SYSTEM ALERT: ALL FIELDS REQUIRED FOR RECRUITMENT", alertRegistrationFailed: "REGISTRATION FAILED",
        alertSoldOut: "SOLD OUT!", alertCartEmpty: "Cart is empty!", alertMaxCompare: "MAX 2 ITEMS ALLOWED IN VS MODE",
        // Stock badges — card (renderCard) and inspect view (gallery.js)
        lampMany: "{n} available", lampLast: "Last one", lampSoon: "Coming soon",
        stockIn: "IN STOCK", stockLow: "LOW STOCK: {n} UNITS", stockLast: "ONLY 1 UNIT LEFT", stockOut: "SOLD OUT", stockSoon: "COMING SOON",
        cartEmpty: "CART IS EMPTY", cartRemove: "Remove",
        addToCartBtn: "Add to Cart", flipToSpecs: "Flip to Specs", flipToFront: "Flip to Front",
        alertComingSoon: "Coming soon — not available to order yet", alertStockLimit: "You already have every unit in stock in your cart",
        missionPromptCode: "Enter the code you'll find inside your PC's box.",
        missionCodeTitle: "WRITE A REVIEW", missionCodeBtn: "CHECK CODE", missionCodeEmpty: "Enter the code first.", missionCodeInvalid: "❌ That code wasn't found. Check it and try again.",
        missionExpiredAlert: "This code has expired (it is valid for 14 days from delivery). If something is wrong with your PC, tell us from your order page or from Information.",
        connectionErrorAlert: "⚠️ CONNECTION ERROR!\nThe server is not responding.",
        alertAllFieldsReview: "SYSTEM ALERT: ALL FIELDS REQUIRED", alertTransmissionFailed: "TRANSMISSION FAILED",
        alertServerError: "SERVER ERROR", alertSelectErrorProtocol: "⚠️ SYSTEM ALERT: Please select a valid Error Protocol.",
        loreFallback: "Press the big button to see all the photos, every part and the extra options.",
        backToPacksBtn: "BACK TO PACKS",

        // Checkout (js/modules/checkout.js)
        coTitle: "Checkout",
        coDemoNotice: "Demo mode: orders are a demo. No real purchase, charge or shipment happens right now.",
        coContact: "Contact", coFirst: "First name", coLast: "Last name", coPhone: "Mobile phone", coEmail: "Email",
        coDelivery: "Delivery",
        coMethodCourier: "Courier", coMethodCourierSub: "anywhere in Greece",
        coMethodHand: "In person", coMethodHandSub: "Thessaloniki",
        coMethodBoxnow: "BOX NOW", coMethodBoxnowSub: "to a locker",
        coAddress: "Address (street, number)", coPostcode: "Postcode", coCity: "City",
        coArea: "Area", coAreaPick: "Pick your area", coHandNote: "I deliver in person, only in these areas of Thessaloniki:",
        coLocker: "BOX NOW locker (address or code)", coLockerNote: "We will confirm the PC's box fits the locker.",
        coInvoiceLabel: "Receipt or invoice", coReceipt: "Receipt", coInvoice: "Invoice", coVat: "VAT number (ΑΦΜ)", coTaxOffice: "Tax office (ΔΟΥ)", coCompany: "Company name",
        coNotes: "Notes (optional)",
        coSummary: "Summary", coTotal: "Total",
        coShipPayNote: "Shipping and payment are agreed on WhatsApp after the order is placed.",
        coTermsAccept: "I accept the terms of sale", coTermsRead: "Read the terms",
        coAdult: "I am 18 or older, or have a parent's or guardian's consent",
        coSubmit: "Place order", coSubmitDemo: "Place demo order",
        coErr_name: "Fill in your first and last name.", coErr_phone: "Enter a Greek phone number, 10 digits.", coErr_email: "Enter a valid email.",
        coErr_address: "Fill in the address.", coErr_postcode: "The postcode is 5 digits.", coErr_city: "Fill in the city.",
        coErr_area: "Pick one of the delivery areas.", coErr_locker: "Say which BOX NOW locker you want.", coErr_method: "Pick a delivery method.",
        coErr_vatNumber: "The VAT number is 9 digits.", coErr_invoice: "An invoice needs the tax office and company name.",
        coErr_terms: "Accept the terms of sale to continue.", coErr_adult: "Confirm your age or a parent's consent.",
        coErr_items: "Something in the cart is no longer valid. Check it and try again.", coErr_coupon: "The coupon is no longer valid.",
        coErrSoldOut: "Just sold out: {name}. Remove it from the cart.",
        coErrNotOrderable: "A system in the cart can't be ordered right now (coming soon, or members first).",
        coErrCouponAccount: "Sign in to use a coupon.", coErrCouponUsed: "The coupon was just used.",
        coErrStale: "\"{name}\" was added to the cart by an older version of the site. Remove it and add it again.",
        coErrNetwork: "Could not connect. Try again.", coErrRate: "Too many attempts from this connection. Try again shortly.",
        coDoneTitle: "Order placed", coDoneDemoTitle: "Demo order placed",
        coDoneNumber: "Order number",
        coDoneText: "Keep this number and message us on WhatsApp to arrange payment and delivery.",
        coDoneDemoText: "It's a demo: you won't be charged and nothing will be sent.",
        coWaBtn: "Continue on WhatsApp", coDoneClose: "Close", coViewOrder: "View your order",

        // My order (js/modules/order-page.js)
        ordTitle: "My order", ordNotFound: "Order not found. Make sure you opened the whole link from the email.",
        ordSt_new: "Placed", ordSt_paid: "Paid", ordSt_building: "Being built", ordSt_packed: "Packed",
        ordSt_shipped: "Shipped", ordSt_delivered: "Delivered", ordSt_completed: "Completed", ordSt_cancelled: "Cancelled",
        ordTracking: "Tracking number", ordItems: "Systems", ordDelivery: "Delivery",
        ordCancelHeading: "Cancel", ordCancelNote: "You can cancel until the order is packed. The system goes back on sale.",
        ordCancelBtn: "Cancel order", ordCancelConfirm: "Cancel this order?", ordCancelled: "The order is cancelled",
        ordCancelTooLate: "The order has already moved on and can't be cancelled from here. Message us on WhatsApp.",
        ordAfterHeading: "After delivery",
        ordReturnNote: "You can ask to return it until {date}.", ordProblemNote: "If something is wrong with the PC, the guarantee runs until {date}.",
        ordReturn: "Return", ordProblem: "I have a problem",
        ordReturnLabel: "Why do you want to return it?", ordProblemLabel: "What is wrong with the PC?",
        ordMessagePlaceholder: "Tell us in your own words…", ordSend: "Send", ordBack: "Back",
        ordMessageShort: "Write a few words so we can help.", ordRequestSent: "Your request was sent. We'll be in touch shortly.",
        ordRequestNotAllowed: "You already have an open request of this kind, or the deadline has passed.",
        ordRequests: "Your requests", ordReqOpen: "Being looked at", ordReqDone: "Done",
        ordWaBtn: "Message us on WhatsApp", ordWaMsg: "Hello! I'm writing about order {number}.",
        coWaMsg: "Hello! I placed order {number} on PHOENIX CODEX (total {total}). How do we go on with payment and delivery?"
    }
};

// A saved choice wins. A first-time visitor gets Greek when any of their browser's preferred languages
// is Greek, and English otherwise — so a visitor from abroad isn't greeted in a language they can't read.
function initialLang() {
    let saved = null;
    try { saved = localStorage.getItem('codex_lang'); } catch (e) {}
    if (saved === 'el' || saved === 'en') return saved;
    const prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    return prefs.some(l => /^el(-|_|$)/i.test(l || '')) ? 'el' : 'en';
}
let currentLang = initialLang();

// Flag icons, shown for the language you'd switch TO, not the currently active one — the neon bar
// icons (assets/icons/bar, see .side-ico in sidebars.css).
const FLAG_GR = `<img class="side-ico" src="assets/icons/bar/flag-gr.png" alt="" aria-hidden="true">`;
const FLAG_UK = `<img class="side-ico" src="assets/icons/bar/flag-uk.png" alt="" aria-hidden="true">`;

export function applyLanguage(lang) {
    document.body.classList.toggle('lang-el', lang === 'el');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = translations[lang]?.[el.dataset.i18n];
        if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const v = translations[lang]?.[el.dataset.i18nPlaceholder];
        if (v !== undefined) el.placeholder = v;
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const v = translations[lang]?.[el.dataset.i18nTitle];
        if (v !== undefined) el.title = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const v = translations[lang]?.[el.dataset.i18nHtml];
        if (v !== undefined) el.innerHTML = v;
    });
    // Name for icon-only controls (colour swatches, close buttons) — read by screen readers, and the
    // fallback label when a phone has no hover tooltip
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const v = translations[lang]?.[el.dataset.i18nAria];
        if (v !== undefined) el.setAttribute('aria-label', v);
    });

    currentLang = lang;
    localStorage.setItem('codex_lang', lang);
    document.documentElement.lang = lang;

    const btn = document.getElementById('lang-toggle-btn');
    // Shows the language you'd switch TO, which is the usual convention but reads backwards to many
    // people ("why is there a UK flag on a Greek page?"). The code under the flag makes it read as
    // "tap for EN" rather than "you are in English".
    if (btn) btn.innerHTML = lang === 'el'
        ? `${FLAG_UK}<span class="lang-code">EN</span>`
        : `${FLAG_GR}<span class="lang-code">ΕΛ</span>`;

    // Re-render JS-templated chrome (card buttons / brief heading / profile menu) so it flips instantly too
    if (window.renderCard) window.renderCard();
    if (window.updateAuthUI) window.updateAuthUI(localStorage.getItem('codex_username'));
    if (window.renderGlobalReviews) window.renderGlobalReviews();
    // Badge titles/descriptions come from CONFIG.ACHIEVEMENTS_LIST rather than data-i18n, so the
    // grids and the rank line have to be rebuilt by hand on a language switch.
    if (window.refreshProgressionUI) window.refreshProgressionUI();
    // Extras rows carry prices/hours baked into their text, so they're built in JS, not data-i18n
    if (window.renderExtras) window.renderExtras();
    if (window.updateCartUI) window.updateCartUI();
    if (window.renderChat) window.renderChat();
    if (window.syncSettingsUI) window.syncSettingsUI();
    // For anything built outside data-i18n that needs to follow the language (modal close labels, …)
    document.dispatchEvent(new CustomEvent('codex:lang', { detail: { lang } }));
}

export function toggleLanguage() {
    applyLanguage(currentLang === 'el' ? 'en' : 'el');
    // Switching the language is one of the badges the API can't observe for itself
    if (window.checkAchievement) window.checkAchievement('polyglot');
}

// An explicit choice (the ΕΛ | EN switch in Settings, the tour's language pick) rather than a flip
export function setLanguage(lang) {
    if (lang !== 'el' && lang !== 'en') return;
    const changed = lang !== currentLang;
    applyLanguage(lang);
    if (changed && window.checkAchievement) window.checkAchievement('polyglot');
}

// For the few places that hold their own {en, el} tables rather than i18n keys — the achievement
// catalogue in config.js is tabular data tied to an id, so it can't go through t().
export function getLang() { return currentLang; }

// t('paintLeadTime', { hours: 48 }) fills {hours} in the string. Values are inserted as-is, so
// only pass numbers/trusted labels — never raw user input into a key rendered with innerHTML.
export function t(key, vars) {
    const str = translations[currentLang]?.[key] ?? translations.el[key] ?? key;
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? vars[name] : m));
}

window.toggleLanguage = toggleLanguage;
window.applyLanguage = applyLanguage;
window.setLanguage = setLanguage;
window.t = t;
