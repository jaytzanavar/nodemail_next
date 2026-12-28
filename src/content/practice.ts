// Copy for the practice-area pages listed under "Advisory" in the header:
// European law and Cadastre law.
//
// Kept out of messages/*.json for the same reason as annulment.ts: the locale
// layout ships every message to the browser on every page.
//
// The pages list the services the firm offers and deliberately state no
// deadlines or procedural rules. A lawyer of the firm should confirm the list
// of services before the pages are published.
// Update `updatedISO` whenever the text is reviewed.
import type { IconName } from '@/components/Icon/Icon'
import { CADASTRE_PATH, EU_LAW_PATH } from '@/lib/routes'
import { AREA_PAGES } from '@/content/areas'

export type PracticeContent = {
    meta: { title: string; description: string }
    breadcrumbHome: string
    // Set on pages that sit under another page (the /advisory/<area> pages):
    // the hero's back link and the breadcrumb then go through it
    parent?: { name: string; path: string }
    hero: { return_btn: string; title: string; title_b: string; text: string }
    updatedISO: string
    intro: { title: string; text: string[] }
    services: { title: string; groups: { icon: IconName; title: string; items: string[] }[] }
    disclaimer: string
    cta: { title: string; text: string; btn: string }
}

type Localized = { [locale: string]: PracticeContent }

const UPDATED_ISO = '2026-12-25'

const SHARED = {
    gr: { breadcrumbHome: 'Αρχική', return_btn: 'Επιστροφή Αρχική', disclaimer: 'Γενικές πληροφορίες, όχι νομική συμβουλή.', btn: 'Επικοινωνήστε μαζί μας' },
    en: { breadcrumbHome: 'Home', return_btn: 'Return Home', disclaimer: 'General information, not legal advice.', btn: 'Contact us' },
    fr: { breadcrumbHome: 'Accueil', return_btn: 'Retour à l’accueil', disclaimer: 'Informations générales, et non un conseil juridique.', btn: 'Contactez-nous' },
}

/* ── European law ─────────────────────────────────────────────────────── */

const euLaw: Localized = {
    gr: {
        meta: {
            title: 'Ευρωπαϊκό Δίκαιο, Ανταγωνισμός & Κρατικές Ενισχύσεις | Δαμουλή',
            description: 'Ευρωπαϊκό δίκαιο: ελεύθερος και αθέμιτος ανταγωνισμός, κρατικές ενισχύσεις, έλεγχος συγκεντρώσεων και εκπροσώπηση ενώπιον ενωσιακών και ελληνικών αρχών.',
        },
        breadcrumbHome: SHARED.gr.breadcrumbHome,
        hero: {
            return_btn: SHARED.gr.return_btn,
            title: 'Ευρωπαϊκό Δίκαιο',
            title_b: 'Ελεύθερος & Αθέμιτος Ανταγωνισμός',
            text: 'Συμβουλεύουμε και εκπροσωπούμε επιχειρήσεις, ιδιώτες και δημόσιους φορείς σε υποθέσεις ανταγωνισμού, κρατικών ενισχύσεων και εφαρμογής του δικαίου της Ευρωπαϊκής Ένωσης.',
        },
        updatedISO: UPDATED_ISO,
        intro: {
            title: 'Αντικείμενο απασχόλησης',
            text: [
                'Το δίκαιο της Ευρωπαϊκής Ένωσης επηρεάζει άμεσα τη λειτουργία κάθε επιχείρησης: τις συμφωνίες της με ανταγωνιστές και συνεργάτες, τις εξαγορές, τις ενισχύσεις που λαμβάνει από το κράτος.',
                'Οι υποθέσεις αυτές συνδυάζουν νομική, οικονομική και τεχνική ανάλυση. Τις χειριζόμαστε τόσο σε συμβουλευτικό επίπεδο, πριν ληφθεί μια επιχειρηματική απόφαση, όσο και δικαστικά, ενώπιον των ελληνικών και των ενωσιακών οργάνων.',
            ],
        },
        services: {
            title: 'Οι υπηρεσίες μας',
            groups: [
                {
                    icon: 'scale',
                    title: 'Ελεύθερος ανταγωνισμός',
                    items: [
                        'Συμπράξεις και συμφωνίες μεταξύ επιχειρήσεων',
                        'Κατάχρηση δεσπόζουσας θέσης',
                        'Εκπροσώπηση ενώπιον της Επιτροπής Ανταγωνισμού και της Ευρωπαϊκής Επιτροπής',
                        'Προσβολή αποφάσεων της Επιτροπής Ανταγωνισμού',
                        'Αγωγές αποζημίωσης για παραβάσεις του δικαίου ανταγωνισμού',
                    ],
                },
                {
                    icon: 'landmark',
                    title: 'Κρατικές ενισχύσεις',
                    items: [
                        'Έλεγχος αν ένα μέτρο συνιστά κρατική ενίσχυση',
                        'Κοινοποίηση ενισχύσεων στην Ευρωπαϊκή Επιτροπή',
                        'Διαφορές από την ανάκτηση ενισχύσεων',
                        'Συμβουλές σε δικαιούχους, ανταγωνιστές και φορείς του Δημοσίου',
                    ],
                },
                {
                    icon: 'briefcase',
                    title: 'Έλεγχος συγκεντρώσεων',
                    items: [
                        'Γνωστοποίηση συγχωνεύσεων και εξαγορών στις αρμόδιες αρχές',
                        'Αξιολόγηση συναλλαγών από πλευράς ανταγωνισμού και κρατικών ενισχύσεων',
                        'Υποστήριξη κατά τον νομικό έλεγχο της συναλλαγής',
                    ],
                },
                {
                    icon: 'shield',
                    title: 'Αθέμιτος ανταγωνισμός',
                    items: [
                        'Παραπλανητικές και αθέμιτες εμπορικές πρακτικές',
                        'Προστασία διακριτικών γνωρισμάτων και επιχειρηματικών απορρήτων',
                        'Αγωγές και ασφαλιστικά μέτρα ενώπιον κάθε αρμόδιου δικαστηρίου ή αρχής',
                    ],
                },
                {
                    icon: 'gavel',
                    title: 'Δικαστήρια της Ευρωπαϊκής Ένωσης',
                    items: [
                        'Προσφυγές ενώπιον του Γενικού Δικαστηρίου',
                        'Αναιρέσεις ενώπιον του Δικαστηρίου της Ευρωπαϊκής Ένωσης',
                        'Υποθέσεις προδικαστικής παραπομπής από ελληνικά δικαστήρια',
                    ],
                },
                {
                    icon: 'file',
                    title: 'Εφαρμογή του ενωσιακού δικαίου στην Ελλάδα',
                    items: [
                        'Επίκληση ενωσιακών κανόνων ενώπιον ελληνικών δικαστηρίων και αρχών',
                        'Ελεύθερη κυκλοφορία προσώπων, υπηρεσιών και κεφαλαίων',
                        'Ευθύνη του Δημοσίου για παράβαση του δικαίου της Ένωσης',
                    ],
                },
            ],
        },
        disclaimer: SHARED.gr.disclaimer,
        cta: {
            title: 'Αντιμετωπίζετε ζήτημα ευρωπαϊκού δικαίου;',
            text: 'Περιγράψτε μας την υπόθεσή σας, για να σας πούμε πώς μπορούμε να βοηθήσουμε.',
            btn: SHARED.gr.btn,
        },
    },
    en: {
        meta: {
            title: 'EU Law, Competition & State Aid in Greece | Damouli Law Firm',
            description: 'EU law in Greece: competition and unfair competition, state aid, merger control and representation before EU and Greek authorities and courts.',
        },
        breadcrumbHome: SHARED.en.breadcrumbHome,
        hero: {
            return_btn: SHARED.en.return_btn,
            title: 'European Law',
            title_b: 'Competition & Unfair Competition',
            text: 'We advise and represent businesses, individuals and public bodies on competition, state aid and the application of European Union law.',
        },
        updatedISO: UPDATED_ISO,
        intro: {
            title: 'Scope of practice',
            text: [
                'European Union law directly affects how a business operates: its agreements with competitors and partners, its acquisitions, and the aid it receives from the State.',
                'These matters combine legal, economic and technical analysis. We handle them both as advisers, before a business decision is taken, and in litigation before Greek and EU bodies.',
            ],
        },
        services: {
            title: 'Our services',
            groups: [
                {
                    icon: 'scale',
                    title: 'Competition law',
                    items: [
                        'Cartels and agreements between undertakings',
                        'Abuse of a dominant position',
                        'Representation before the Hellenic Competition Commission and the European Commission',
                        'Challenges to decisions of the Hellenic Competition Commission',
                        'Damages actions for breaches of competition law',
                    ],
                },
                {
                    icon: 'landmark',
                    title: 'State aid',
                    items: [
                        'Assessing whether a measure is state aid',
                        'Notification of aid to the European Commission',
                        'Disputes over the recovery of aid',
                        'Advice to beneficiaries, competitors and public bodies',
                    ],
                },
                {
                    icon: 'briefcase',
                    title: 'Merger control',
                    items: [
                        'Notification of mergers and acquisitions to the competent authorities',
                        'Competition and state aid review of transactions',
                        'Support during the legal due diligence of a transaction',
                    ],
                },
                {
                    icon: 'shield',
                    title: 'Unfair competition',
                    items: [
                        'Misleading and unfair commercial practices',
                        'Protection of distinctive signs and trade secrets',
                        'Actions and interim measures before any competent court or authority',
                    ],
                },
                {
                    icon: 'gavel',
                    title: 'Courts of the European Union',
                    items: [
                        'Actions before the General Court',
                        'Appeals before the Court of Justice of the European Union',
                        'Preliminary references made by Greek courts',
                    ],
                },
                {
                    icon: 'file',
                    title: 'EU law before Greek courts and authorities',
                    items: [
                        'Relying on EU rules before Greek courts and authorities',
                        'Free movement of persons, services and capital',
                        'State liability for breaches of EU law',
                    ],
                },
            ],
        },
        disclaimer: SHARED.en.disclaimer,
        cta: {
            title: 'Facing a question of EU law?',
            text: 'Tell us about your case, and we will explain how we can help.',
            btn: SHARED.en.btn,
        },
    },
    fr: {
        meta: {
            title: 'Droit européen, concurrence et aides d’État en Grèce | Damouli',
            description: 'Droit de l’Union en Grèce : concurrence, concurrence déloyale, aides d’État, contrôle des concentrations et représentation devant les autorités.',
        },
        breadcrumbHome: SHARED.fr.breadcrumbHome,
        hero: {
            return_btn: SHARED.fr.return_btn,
            title: 'Droit européen',
            title_b: 'Concurrence et concurrence déloyale',
            text: 'Nous conseillons et représentons entreprises, particuliers et organismes publics en matière de concurrence, d’aides d’État et d’application du droit de l’Union européenne.',
        },
        updatedISO: UPDATED_ISO,
        intro: {
            title: 'Domaine d’activité',
            text: [
                'Le droit de l’Union européenne touche directement la vie de l’entreprise : ses accords avec concurrents et partenaires, ses acquisitions, les aides qu’elle reçoit de l’État.',
                'Ces dossiers associent analyse juridique, économique et technique. Nous les traitons en conseil, avant la décision de l’entreprise, comme au contentieux, devant les instances grecques et européennes.',
            ],
        },
        services: {
            title: 'Nos services',
            groups: [
                {
                    icon: 'scale',
                    title: 'Droit de la concurrence',
                    items: [
                        'Ententes et accords entre entreprises',
                        'Abus de position dominante',
                        'Représentation devant la Commission hellénique de la concurrence et la Commission européenne',
                        'Recours contre les décisions de la Commission hellénique de la concurrence',
                        'Actions en réparation pour infraction au droit de la concurrence',
                    ],
                },
                {
                    icon: 'landmark',
                    title: 'Aides d’État',
                    items: [
                        'Qualification d’une mesure en aide d’État',
                        'Notification des aides à la Commission européenne',
                        'Litiges relatifs à la récupération des aides',
                        'Conseil aux bénéficiaires, aux concurrents et aux organismes publics',
                    ],
                },
                {
                    icon: 'briefcase',
                    title: 'Contrôle des concentrations',
                    items: [
                        'Notification des fusions et acquisitions aux autorités compétentes',
                        'Examen des opérations au regard de la concurrence et des aides d’État',
                        'Assistance lors de l’audit juridique de l’opération',
                    ],
                },
                {
                    icon: 'shield',
                    title: 'Concurrence déloyale',
                    items: [
                        'Pratiques commerciales trompeuses et déloyales',
                        'Protection des signes distinctifs et des secrets d’affaires',
                        'Actions et mesures provisoires devant toute juridiction ou autorité compétente',
                    ],
                },
                {
                    icon: 'gavel',
                    title: 'Juridictions de l’Union européenne',
                    items: [
                        'Recours devant le Tribunal',
                        'Pourvois devant la Cour de justice de l’Union européenne',
                        'Renvois préjudiciels formés par les juridictions grecques',
                    ],
                },
                {
                    icon: 'file',
                    title: 'Le droit de l’Union devant les juridictions grecques',
                    items: [
                        'Invocation des règles de l’Union devant les juridictions et autorités grecques',
                        'Libre circulation des personnes, des services et des capitaux',
                        'Responsabilité de l’État pour violation du droit de l’Union',
                    ],
                },
            ],
        },
        disclaimer: SHARED.fr.disclaimer,
        cta: {
            title: 'Une question de droit européen ?',
            text: 'Décrivez-nous votre dossier, et nous vous dirons comment nous pouvons vous aider.',
            btn: SHARED.fr.btn,
        },
    },
}

/* ── Cadastre law ─────────────────────────────────────────────────────── */

const cadastre: Localized = {
    gr: {
        meta: {
            title: 'Δίκαιο Κτηματολογίου & Ακινήτων | Δικηγόροι Αθήνα, Δαμουλή',
            description: 'Κτηματολόγιο: δηλώσεις ιδιοκτησίας, αιτήσεις διόρθωσης, πρόδηλα σφάλματα, αγωγές διόρθωσης κτηματολογικών εγγραφών, έλεγχος τίτλων και εμπράγματες αγωγές.',
        },
        breadcrumbHome: SHARED.gr.breadcrumbHome,
        hero: {
            return_btn: SHARED.gr.return_btn,
            title: 'Δίκαιο Κτηματολογίου',
            title_b: 'Δίκαιο Ακινήτων',
            text: 'Κατοχυρώνουμε την ιδιοκτησία σας στο Κτηματολόγιο: από τη δήλωση του δικαιώματος έως τη διόρθωση μιας λανθασμένης εγγραφής, εξώδικα ή δικαστικά.',
        },
        updatedISO: UPDATED_ISO,
        intro: {
            title: 'Αντικείμενο απασχόλησης',
            text: [
                'Το δίκαιο του Κτηματολογίου αφορά την καταγραφή της κυριότητας και των λοιπών δικαιωμάτων σε γη και κτίσματα. Ό,τι αναγράφεται στο κτηματολογικό φύλλο καθορίζει αν ένα ακίνητο μπορεί να μεταβιβαστεί, να υποθηκευτεί ή να κληρονομηθεί χωρίς εμπόδια.',
                'Ένα λάθος στον δικαιούχο, στα όρια ή στο εμβαδόν δεν διορθώνεται μόνο του. Ελέγχουμε τους τίτλους και την εγγραφή, και επιλέγουμε τη συντομότερη διαδικασία διόρθωσης που επιτρέπει ο νόμος για την περίπτωσή σας.',
            ],
        },
        services: {
            title: 'Οι υπηρεσίες μας',
            groups: [
                {
                    icon: 'file',
                    title: 'Κτηματογράφηση και δηλώσεις',
                    items: [
                        'Δήλωση των δικαιωμάτων σας στο Κτηματολόγιο',
                        'Εκπρόθεσμες δηλώσεις',
                        'Έλεγχος των στοιχείων της ανάρτησης',
                        'Αιτήσεις διόρθωσης και ενστάσεις κατά της ανάρτησης',
                        'Εκπροσώπηση ενώπιον των επιτροπών ενστάσεων',
                    ],
                },
                {
                    icon: 'pin',
                    title: 'Διόρθωση κτηματολογικών εγγραφών',
                    items: [
                        'Αίτηση διόρθωσης πρόδηλου σφάλματος',
                        'Αίτηση διόρθωσης γεωμετρικών στοιχείων',
                        'Εξώδικη διόρθωση ανακριβούς πρώτης εγγραφής',
                        'Αγωγή διόρθωσης ανακριβούς πρώτης εγγραφής',
                        'Ακίνητα που εμφανίζονται ως «αγνώστου ιδιοκτήτη»',
                        'Αντιρρήσεις ενώπιον του Κτηματολογικού Δικαστή',
                    ],
                },
                {
                    icon: 'shield',
                    title: 'Έλεγχος τίτλων και μεταβιβάσεις',
                    items: [
                        'Έλεγχος τίτλων σε Κτηματολόγιο και υποθηκοφυλακεία',
                        'Νομική υποστήριξη σε αγορά και πώληση ακινήτου',
                        'Καταχώριση πράξεων στα κτηματολογικά βιβλία',
                        'Διαφορές από κατασχέσεις και πλειστηριασμούς ακινήτων',
                    ],
                },
                {
                    icon: 'gavel',
                    title: 'Εμπράγματες αγωγές',
                    items: [
                        'Διεκδικητική και αναγνωριστική αγωγή κυριότητας',
                        'Αγωγές αποβολής και διατάραξης της νομής',
                        'Αναγνώριση κυριότητας με χρησικτησία',
                        'Διαφορές συνιδιοκτητών και διανομή ακινήτου',
                    ],
                },
                {
                    icon: 'landmark',
                    title: 'Υποθήκες και προσημειώσεις',
                    items: [
                        'Εγγραφή και εξάλειψη υποθηκών',
                        'Εγγραφή και εξάλειψη προσημειώσεων',
                        'Τροπή προσημείωσης σε υποθήκη',
                    ],
                },
                {
                    icon: 'building',
                    title: 'Δάση, απαλλοτριώσεις και πολεοδομία',
                    items: [
                        'Αντιρρήσεις κατά δασικών χαρτών',
                        'Καθορισμός τιμής μονάδας και αναγνώριση δικαιούχων αποζημίωσης',
                        'Άρση ρυμοτομικής απαλλοτρίωσης',
                        'Διαφορές από πράξεις εφαρμογής',
                        'Αυθαίρετες κατασκευές και εκτός σχεδίου ακίνητα',
                    ],
                },
            ],
        },
        disclaimer: SHARED.gr.disclaimer,
        cta: {
            title: 'Εντοπίσατε λάθος στο Κτηματολόγιο;',
            text: 'Στείλτε μας τους τίτλους και το κτηματολογικό φύλλο, για να ελέγξουμε πώς διορθώνεται.',
            btn: SHARED.gr.btn,
        },
    },
    en: {
        meta: {
            title: 'Greek Cadastre & Real Estate Law | Damouli Law Firm, Athens',
            description: 'Greek Cadastre (Ktimatologio): property declarations, correction of cadastral entries, obvious errors, title checks and property litigation in Greece.',
        },
        breadcrumbHome: SHARED.en.breadcrumbHome,
        hero: {
            return_btn: SHARED.en.return_btn,
            title: 'Cadastre Law',
            title_b: 'Real Estate Law',
            text: 'We secure your property in the Hellenic Cadastre: from declaring your right to correcting a wrong entry, out of court or in court.',
        },
        updatedISO: UPDATED_ISO,
        intro: {
            title: 'Scope of practice',
            text: [
                'Cadastre law governs how ownership and other rights in land and buildings are recorded in Greece. What the cadastral sheet shows decides whether a property can be sold, mortgaged or inherited without obstacles.',
                'An error in the owner, the boundaries or the surface area does not correct itself. We check the title deeds and the entry, and choose the shortest correction procedure the law allows in your case.',
            ],
        },
        services: {
            title: 'Our services',
            groups: [
                {
                    icon: 'file',
                    title: 'Cadastral survey and declarations',
                    items: [
                        'Declaring your rights to the Cadastre',
                        'Late declarations',
                        'Checking the posted survey data',
                        'Correction requests and objections to the posted data',
                        'Representation before the objection committees',
                    ],
                },
                {
                    icon: 'pin',
                    title: 'Correction of cadastral entries',
                    items: [
                        'Application to correct an obvious error',
                        'Application to correct geometric data',
                        'Out-of-court correction of an inaccurate first registration',
                        'Court action to correct an inaccurate first registration',
                        'Properties recorded as “owner unknown”',
                        'Objections before the Cadastral Judge',
                    ],
                },
                {
                    icon: 'shield',
                    title: 'Title checks and transfers',
                    items: [
                        'Title searches at the Cadastre and the land registries',
                        'Legal support when buying or selling property',
                        'Registration of deeds in the cadastral records',
                        'Disputes over seizures and forced auctions of property',
                    ],
                },
                {
                    icon: 'gavel',
                    title: 'Property actions',
                    items: [
                        'Actions to recover or to confirm ownership',
                        'Actions for dispossession and disturbance of possession',
                        'Ownership acquired by adverse possession',
                        'Co-owner disputes and partition of property',
                    ],
                },
                {
                    icon: 'landmark',
                    title: 'Mortgages and pre-notations',
                    items: [
                        'Registration and removal of mortgages',
                        'Registration and removal of mortgage pre-notations',
                        'Conversion of a pre-notation into a mortgage',
                    ],
                },
                {
                    icon: 'building',
                    title: 'Forests, expropriations and planning',
                    items: [
                        'Objections to forest maps',
                        'Setting the unit price and identifying those entitled to compensation',
                        'Lifting of planning expropriations',
                        'Disputes over urban plan implementation acts',
                        'Unauthorised buildings and properties outside the town plan',
                    ],
                },
            ],
        },
        disclaimer: SHARED.en.disclaimer,
        cta: {
            title: 'Found an error in the Cadastre?',
            text: 'Send us your title deeds and the cadastral sheet, so that we can check how it can be corrected.',
            btn: SHARED.en.btn,
        },
    },
    fr: {
        meta: {
            title: 'Droit du cadastre et immobilier en Grèce | Cabinet Damouli',
            description: 'Cadastre hellénique : déclarations de propriété, rectification des inscriptions, erreurs manifestes, vérification des titres et contentieux immobilier.',
        },
        breadcrumbHome: SHARED.fr.breadcrumbHome,
        hero: {
            return_btn: SHARED.fr.return_btn,
            title: 'Droit du cadastre',
            title_b: 'Droit immobilier',
            text: 'Nous sécurisons votre propriété au Cadastre hellénique : de la déclaration de votre droit à la rectification d’une inscription erronée, à l’amiable ou en justice.',
        },
        updatedISO: UPDATED_ISO,
        intro: {
            title: 'Domaine d’activité',
            text: [
                'Le droit du cadastre régit l’inscription de la propriété et des autres droits sur les terrains et les bâtiments en Grèce. Ce que montre la fiche cadastrale détermine si un bien peut être vendu, hypothéqué ou transmis sans obstacle.',
                'Une erreur sur le titulaire, les limites ou la superficie ne se corrige pas d’elle-même. Nous vérifions les titres et l’inscription, puis retenons la procédure de rectification la plus courte que la loi permet dans votre cas.',
            ],
        },
        services: {
            title: 'Nos services',
            groups: [
                {
                    icon: 'file',
                    title: 'Levé cadastral et déclarations',
                    items: [
                        'Déclaration de vos droits au Cadastre',
                        'Déclarations tardives',
                        'Vérification des données affichées',
                        'Demandes de rectification et objections contre les données affichées',
                        'Représentation devant les commissions d’objections',
                    ],
                },
                {
                    icon: 'pin',
                    title: 'Rectification des inscriptions cadastrales',
                    items: [
                        'Demande de rectification d’une erreur manifeste',
                        'Demande de rectification des données géométriques',
                        'Rectification amiable d’une première inscription inexacte',
                        'Action en rectification d’une première inscription inexacte',
                        'Biens inscrits comme « propriétaire inconnu »',
                        'Oppositions devant le juge du cadastre',
                    ],
                },
                {
                    icon: 'shield',
                    title: 'Vérification des titres et mutations',
                    items: [
                        'Recherches de titres au Cadastre et aux conservations des hypothèques',
                        'Assistance juridique à l’achat et à la vente d’un bien',
                        'Inscription des actes dans les registres cadastraux',
                        'Litiges nés de saisies et de ventes aux enchères immobilières',
                    ],
                },
                {
                    icon: 'gavel',
                    title: 'Actions réelles',
                    items: [
                        'Action en revendication et action en reconnaissance de propriété',
                        'Actions possessoires',
                        'Propriété acquise par usucapion',
                        'Litiges entre copropriétaires et partage du bien',
                    ],
                },
                {
                    icon: 'landmark',
                    title: 'Hypothèques et prénotations',
                    items: [
                        'Inscription et radiation d’hypothèques',
                        'Inscription et radiation de prénotations hypothécaires',
                        'Conversion d’une prénotation en hypothèque',
                    ],
                },
                {
                    icon: 'building',
                    title: 'Forêts, expropriations et urbanisme',
                    items: [
                        'Objections contre les cartes forestières',
                        'Fixation du prix unitaire et reconnaissance des ayants droit à l’indemnité',
                        'Levée d’une expropriation d’urbanisme',
                        'Litiges relatifs aux actes d’application du plan d’urbanisme',
                        'Constructions irrégulières et biens hors plan d’urbanisme',
                    ],
                },
            ],
        },
        disclaimer: SHARED.fr.disclaimer,
        cta: {
            title: 'Une erreur au Cadastre ?',
            text: 'Envoyez-nous vos titres et la fiche cadastrale, afin que nous vérifiions comment la rectifier.',
            btn: SHARED.fr.btn,
        },
    },
}

const PAGES: { [path: string]: Localized } = {
    [EU_LAW_PATH]: euLaw,
    [CADASTRE_PATH]: cadastre,
    ...AREA_PAGES,
}

export function hasPracticeContent(path: string): boolean {
    return path in PAGES
}

export function getPracticeContent(path: string, locale: string): PracticeContent {
    const page = PAGES[path]
    return page[locale] ?? page.en
}
