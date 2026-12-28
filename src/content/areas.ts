// Copy for the detail pages of the practice-area cards (/advisory/<area>):
// civil, contract, employment and corporate law. The administrative and
// real-estate cards lead to the annulment and cadastre pages instead.
//
// Same rules as practice.ts: the pages list the services the firm offers and
// state no deadlines or procedural rules. A lawyer of the firm should confirm
// each list before the pages are published.
// Update `UPDATED_ISO` whenever the text is reviewed.
import type { IconName } from '@/components/Icon/Icon'
import type { PracticeContent } from '@/content/practice'
import { ADVISORY_PATH, CIVIL_PATH, CONTRACT_PATH, CORPORATE_PATH, EMPLOYMENT_PATH } from '@/lib/routes'

const UPDATED_ISO = '2026-12-25'

type Locale = 'gr' | 'en' | 'fr'

// Wording that is the same on every area page
const SHARED = {
    gr: {
        home: 'Αρχική', parent: 'Πεδία Ειδίκευσης', back: 'Όλα τα πεδία ειδίκευσης',
        intro: 'Αντικείμενο απασχόλησης', services: 'Οι υπηρεσίες μας',
        disclaimer: 'Γενικές πληροφορίες, όχι νομική συμβουλή.', btn: 'Επικοινωνήστε μαζί μας',
    },
    en: {
        home: 'Home', parent: 'Practice Areas', back: 'All practice areas',
        intro: 'Scope of practice', services: 'Our services',
        disclaimer: 'General information, not legal advice.', btn: 'Contact us',
    },
    fr: {
        home: 'Accueil', parent: 'Domaines de compétence', back: 'Tous les domaines de compétence',
        intro: 'Domaine d’activité', services: 'Nos services',
        disclaimer: 'Informations générales, et non un conseil juridique.', btn: 'Contactez-nous',
    },
}

// What changes from one area to the next
type AreaCopy = {
    metaTitle: string
    metaDescription: string
    title: string
    subtitle: string
    lead: string
    intro: string[]
    groups: { icon: IconName; title: string; items: string[] }[]
    ctaTitle: string
    ctaText: string
}

function page(locale: Locale, a: AreaCopy): PracticeContent {
    const s = SHARED[locale]
    return {
        meta: { title: a.metaTitle, description: a.metaDescription },
        breadcrumbHome: s.home,
        parent: { name: s.parent, path: ADVISORY_PATH },
        hero: { return_btn: s.back, title: a.title, title_b: a.subtitle, text: a.lead },
        updatedISO: UPDATED_ISO,
        intro: { title: s.intro, text: a.intro },
        services: { title: s.services, groups: a.groups },
        disclaimer: s.disclaimer,
        cta: { title: a.ctaTitle, text: a.ctaText, btn: s.btn },
    }
}

type Localized = { [locale: string]: PracticeContent }

/* ── Civil law ────────────────────────────────────────────────────────── */

const civil: Localized = {
    gr: page('gr', {
        metaTitle: 'Αστικό Δίκαιο: Οικογενειακό, Κληρονομικό, Ενοχικό | Δαμουλή',
        metaDescription: 'Αστικό δίκαιο: διαζύγια και επιμέλεια, κληρονομικά, αποζημιώσεις, μισθωτικές διαφορές, κυριότητα και νομή. Συμβουλές και δικαστική εκπροσώπηση στην Αθήνα.',
        title: 'Αστικό Δίκαιο',
        subtitle: 'Οικογένεια, κληρονομιά, ενοχές και ιδιοκτησία',
        lead: 'Σας συμβουλεύουμε και σας εκπροσωπούμε στις υποθέσεις που αφορούν την οικογένεια, την περιουσία και τις απαιτήσεις σας, εξώδικα ή ενώπιον των δικαστηρίων.',
        intro: [
            'Το αστικό δίκαιο ρυθμίζει τις σχέσεις μεταξύ ιδιωτών: τον γάμο και τα παιδιά, την κληρονομιά, τις οφειλές και τις αποζημιώσεις, την κυριότητα σε κινητά και ακίνητα.',
            'Οι υποθέσεις αυτές είναι συχνά και προσωπικές. Εξετάζουμε πρώτα αν μπορεί να βρεθεί λύση με συμφωνία και, όπου αυτό δεν είναι εφικτό, αναλαμβάνουμε τη δικαστική διεκδίκηση.',
        ],
        groups: [
            {
                icon: 'users',
                title: 'Οικογενειακό δίκαιο',
                items: [
                    'Συναινετικό διαζύγιο και διαζύγιο με αντιδικία',
                    'Επιμέλεια, επικοινωνία και διατροφή τέκνων',
                    'Διατροφή συζύγου και συμμετοχή στα αποκτήματα',
                    'Αναγνώριση και προσβολή πατρότητας',
                    'Υιοθεσία',
                ],
            },
            {
                icon: 'file',
                title: 'Κληρονομικό δίκαιο',
                items: [
                    'Σύνταξη και δημοσίευση διαθήκης',
                    'Αποδοχή και αποποίηση κληρονομιάς',
                    'Διεκδίκηση νόμιμης μοίρας',
                    'Προσβολή διαθήκης',
                    'Έκδοση κληρονομητηρίου',
                ],
            },
            {
                icon: 'scale',
                title: 'Ενοχικό δίκαιο',
                items: [
                    'Διεκδίκηση και απόκρουση χρηματικών απαιτήσεων',
                    'Αποζημίωση από αδικοπραξία',
                    'Αποζημίωση από τροχαία ατυχήματα',
                    'Μισθωτικές διαφορές και απόδοση μισθίου',
                ],
            },
            {
                icon: 'building',
                title: 'Εμπράγματο δίκαιο',
                items: [
                    'Προστασία της κυριότητας και της νομής',
                    'Δουλείες και διαφορές μεταξύ γειτονικών ακινήτων',
                    'Οριζόντια ιδιοκτησία και διαφορές πολυκατοικίας',
                    'Αναγνώριση κυριότητας με χρησικτησία',
                ],
            },
            {
                icon: 'shield',
                title: 'Προστασία του προσώπου',
                items: [
                    'Προσβολή της προσωπικότητας, της τιμής και της υπόληψης',
                    'Προστασία του ονόματος και της εικόνας',
                    'Δικαστική συμπαράσταση',
                ],
            },
            {
                icon: 'gavel',
                title: 'Δικαστική εκπροσώπηση',
                items: [
                    'Αγωγές και ασφαλιστικά μέτρα',
                    'Διαταγές πληρωμής',
                    'Αναγκαστική εκτέλεση και ανακοπές',
                    'Εξώδικη επίλυση και διαμεσολάβηση',
                ],
            },
        ],
        ctaTitle: 'Έχετε υπόθεση αστικού δικαίου;',
        ctaText: 'Περιγράψτε μας την υπόθεσή σας, για να σας πούμε πώς μπορούμε να βοηθήσουμε.',
    }),
    en: page('en', {
        metaTitle: 'Civil Law in Greece: Family, Inheritance, Claims | Damouli',
        metaDescription: 'Civil law in Greece: divorce and custody, inheritance, compensation claims, lease disputes, ownership and possession. Advice and court representation in Athens.',
        title: 'Civil Law',
        subtitle: 'Family, inheritance, obligations and property',
        lead: 'We advise and represent you in matters concerning your family, your property and your claims, out of court or before the courts.',
        intro: [
            'Civil law governs relations between private persons: marriage and children, inheritance, debts and compensation, ownership of movable and immovable property.',
            'These matters are often personal as well. We first examine whether a solution can be reached by agreement and, where that is not possible, we take the claim to court.',
        ],
        groups: [
            {
                icon: 'users',
                title: 'Family law',
                items: [
                    'Divorce by mutual consent and contested divorce',
                    'Custody, contact and child maintenance',
                    'Spousal maintenance and the claim to a share of assets acquired during marriage',
                    'Establishing and contesting paternity',
                    'Adoption',
                ],
            },
            {
                icon: 'file',
                title: 'Inheritance law',
                items: [
                    'Drafting and publication of wills',
                    'Acceptance and renunciation of an inheritance',
                    'Claims to the compulsory share',
                    'Challenges to a will',
                    'Certificates of inheritance',
                ],
            },
            {
                icon: 'scale',
                title: 'Law of obligations',
                items: [
                    'Bringing and defending money claims',
                    'Compensation for unlawful acts',
                    'Compensation for road traffic accidents',
                    'Lease disputes and recovery of leased premises',
                ],
            },
            {
                icon: 'building',
                title: 'Property law',
                items: [
                    'Protection of ownership and possession',
                    'Easements and disputes between neighbouring properties',
                    'Horizontal property and disputes in apartment buildings',
                    'Ownership acquired by adverse possession',
                ],
            },
            {
                icon: 'shield',
                title: 'Protection of the person',
                items: [
                    'Infringement of personality rights, honour and reputation',
                    'Protection of name and image',
                    'Court-appointed assistance for adults lacking capacity',
                ],
            },
            {
                icon: 'gavel',
                title: 'Litigation',
                items: [
                    'Actions and interim measures',
                    'Payment orders',
                    'Enforcement and objections to enforcement',
                    'Out-of-court settlement and mediation',
                ],
            },
        ],
        ctaTitle: 'Do you have a civil law matter?',
        ctaText: 'Tell us about your case, and we will explain how we can help.',
    }),
    fr: page('fr', {
        metaTitle: 'Droit civil en Grèce : famille, successions | Cabinet Damouli',
        metaDescription: 'Droit civil en Grèce : divorce et garde, successions, indemnisation, litiges locatifs, propriété et possession. Conseil et représentation en justice à Athènes.',
        title: 'Droit civil',
        subtitle: 'Famille, successions, obligations et biens',
        lead: 'Nous vous conseillons et vous représentons dans les affaires qui touchent votre famille, votre patrimoine et vos créances, à l’amiable ou devant les tribunaux.',
        intro: [
            'Le droit civil régit les rapports entre particuliers : le mariage et les enfants, les successions, les dettes et les indemnisations, la propriété des meubles et des immeubles.',
            'Ces affaires sont souvent aussi personnelles. Nous examinons d’abord si une solution peut être trouvée par accord et, lorsque ce n’est pas possible, nous portons la demande en justice.',
        ],
        groups: [
            {
                icon: 'users',
                title: 'Droit de la famille',
                items: [
                    'Divorce par consentement mutuel et divorce contentieux',
                    'Garde, droit de visite et pension alimentaire des enfants',
                    'Pension entre époux et participation aux acquêts',
                    'Reconnaissance et contestation de paternité',
                    'Adoption',
                ],
            },
            {
                icon: 'file',
                title: 'Droit des successions',
                items: [
                    'Rédaction et publication de testaments',
                    'Acceptation et renonciation à une succession',
                    'Revendication de la réserve héréditaire',
                    'Contestation d’un testament',
                    'Certificat d’hérédité',
                ],
            },
            {
                icon: 'scale',
                title: 'Droit des obligations',
                items: [
                    'Recouvrement et contestation de créances',
                    'Indemnisation pour acte illicite',
                    'Indemnisation des accidents de la circulation',
                    'Litiges locatifs et restitution des lieux loués',
                ],
            },
            {
                icon: 'building',
                title: 'Droit des biens',
                items: [
                    'Protection de la propriété et de la possession',
                    'Servitudes et litiges de voisinage',
                    'Copropriété et litiges d’immeuble',
                    'Propriété acquise par usucapion',
                ],
            },
            {
                icon: 'shield',
                title: 'Protection de la personne',
                items: [
                    'Atteintes à la personnalité, à l’honneur et à la réputation',
                    'Protection du nom et de l’image',
                    'Assistance judiciaire des majeurs',
                ],
            },
            {
                icon: 'gavel',
                title: 'Représentation en justice',
                items: [
                    'Actions et mesures provisoires',
                    'Injonctions de payer',
                    'Exécution forcée et oppositions',
                    'Règlement amiable et médiation',
                ],
            },
        ],
        ctaTitle: 'Une affaire de droit civil ?',
        ctaText: 'Décrivez-nous votre dossier, et nous vous dirons comment nous pouvons vous aider.',
    }),
}

/* ── Contract law ─────────────────────────────────────────────────────── */

const contract: Localized = {
    gr: page('gr', {
        metaTitle: 'Δίκαιο Συμβάσεων: Σύνταξη & Έλεγχος Συμβάσεων | Δαμουλή',
        metaDescription: 'Δίκαιο συμβάσεων: σύνταξη, έλεγχος και διαπραγμάτευση ιδιωτικών συμφωνητικών, μισθώσεων, εμπορικών συμβάσεων και συμβάσεων ακινήτων. Διαφορές από συμβάσεις.',
        title: 'Δίκαιο Συμβάσεων',
        subtitle: 'Σύνταξη, έλεγχος και διαπραγμάτευση',
        lead: 'Συντάσσουμε, ελέγχουμε και διαπραγματευόμαστε τις συμβάσεις σας, ώστε να γνωρίζετε τι υπογράφετε και να προστατεύεστε αν ο αντισυμβαλλόμενος δεν τηρήσει τα συμφωνηθέντα.',
        intro: [
            'Μια σύμβαση καθορίζει τι οφείλει κάθε πλευρά και τι συμβαίνει αν δεν το εκπληρώσει. Οι περισσότερες διαφορές ξεκινούν από όρους που έμειναν ασαφείς ή δεν γράφτηκαν ποτέ.',
            'Αναλαμβάνουμε τη σύμβαση πριν από την υπογραφή, για να προλάβουμε τη διαφορά, αλλά και μετά, όταν πρέπει να εκτελεστεί, να τροποποιηθεί ή να λυθεί.',
        ],
        groups: [
            {
                icon: 'file',
                title: 'Σύνταξη συμβάσεων',
                items: [
                    'Ιδιωτικά συμφωνητικά κάθε είδους',
                    'Συμβάσεις πώλησης και προσύμφωνα',
                    'Συμβάσεις έργου και παροχής υπηρεσιών',
                    'Συμβάσεις δανείου και αναγνώρισης χρέους',
                ],
            },
            {
                icon: 'shield',
                title: 'Έλεγχος πριν από την υπογραφή',
                items: [
                    'Έλεγχος του σχεδίου που σας προτείνει ο αντισυμβαλλόμενος',
                    'Εντοπισμός καταχρηστικών ή επισφαλών όρων',
                    'Ρήτρες ευθύνης, ποινικές ρήτρες και εγγυήσεις',
                    'Γενικοί όροι συναλλαγών',
                ],
            },
            {
                icon: 'users',
                title: 'Διαπραγμάτευση',
                items: [
                    'Εκπροσώπηση στις διαπραγματεύσεις',
                    'Τροποποίηση και ανανέωση συμβάσεων',
                    'Συμβιβαστική επίλυση και εξώδικοι συμβιβασμοί',
                ],
            },
            {
                icon: 'briefcase',
                title: 'Εμπορικές συμβάσεις',
                items: [
                    'Διανομή, εμπορική αντιπροσωπεία και δικαιόχρηση (franchising)',
                    'Συμβάσεις προμήθειας και συνεργασίας',
                    'Συμφωνίες εμπιστευτικότητας και μη ανταγωνισμού',
                ],
            },
            {
                icon: 'building',
                title: 'Συμβάσεις ακινήτων',
                items: [
                    'Μισθώσεις κατοικίας και επαγγελματικές μισθώσεις',
                    'Προσύμφωνα και συμβάσεις αγοραπωλησίας',
                    'Εργολαβικά και συμβάσεις αντιπαροχής',
                ],
            },
            {
                icon: 'gavel',
                title: 'Διαφορές από συμβάσεις',
                items: [
                    'Καταγγελία και υπαναχώρηση',
                    'Αποζημίωση για αθέτηση ή πλημμελή εκπλήρωση',
                    'Ακύρωση σύμβασης λόγω πλάνης, απάτης ή απειλής',
                    'Εκπροσώπηση ενώπιον των δικαστηρίων και σε διαιτησία',
                ],
            },
        ],
        ctaTitle: 'Ετοιμάζεστε να υπογράψετε μια σύμβαση;',
        ctaText: 'Στείλτε μας το σχέδιο, για να το ελέγξουμε πριν δεσμευτείτε.',
    }),
    en: page('en', {
        metaTitle: 'Contract Law in Greece: Drafting & Review | Damouli Law Firm',
        metaDescription: 'Contract law in Greece: drafting, review and negotiation of private agreements, leases, commercial contracts and property contracts. Contract disputes.',
        title: 'Contract Law',
        subtitle: 'Drafting, review and negotiation',
        lead: 'We draft, review and negotiate your contracts, so that you know what you are signing and are protected if the other party does not keep to what was agreed.',
        intro: [
            'A contract sets out what each side owes and what happens if it fails to deliver. Most disputes start from terms that were left unclear or were never written down.',
            'We work on the contract before it is signed, to prevent the dispute, and afterwards, when it has to be performed, amended or brought to an end.',
        ],
        groups: [
            {
                icon: 'file',
                title: 'Drafting',
                items: [
                    'Private agreements of every kind',
                    'Sale contracts and preliminary agreements',
                    'Contracts for works and for services',
                    'Loan agreements and acknowledgements of debt',
                ],
            },
            {
                icon: 'shield',
                title: 'Review before signing',
                items: [
                    'Review of the draft proposed by the other party',
                    'Identifying unfair or risky terms',
                    'Liability clauses, penalty clauses and guarantees',
                    'General terms and conditions',
                ],
            },
            {
                icon: 'users',
                title: 'Negotiation',
                items: [
                    'Representation in negotiations',
                    'Amendment and renewal of contracts',
                    'Settlements and out-of-court compromises',
                ],
            },
            {
                icon: 'briefcase',
                title: 'Commercial contracts',
                items: [
                    'Distribution, commercial agency and franchising',
                    'Supply and cooperation agreements',
                    'Confidentiality and non-compete agreements',
                ],
            },
            {
                icon: 'building',
                title: 'Property contracts',
                items: [
                    'Residential and commercial leases',
                    'Preliminary agreements and sale contracts',
                    'Construction contracts and land-for-flats agreements',
                ],
            },
            {
                icon: 'gavel',
                title: 'Contract disputes',
                items: [
                    'Termination and rescission',
                    'Damages for breach or defective performance',
                    'Annulment of a contract for mistake, fraud or duress',
                    'Representation before the courts and in arbitration',
                ],
            },
        ],
        ctaTitle: 'About to sign a contract?',
        ctaText: 'Send us the draft, so that we can review it before you commit.',
    }),
    fr: page('fr', {
        metaTitle: 'Droit des contrats en Grèce : rédaction et examen | Damouli',
        metaDescription: 'Droit des contrats en Grèce : rédaction, examen et négociation d’accords privés, de baux, de contrats commerciaux et immobiliers. Litiges contractuels.',
        title: 'Droit des contrats',
        subtitle: 'Rédaction, examen et négociation',
        lead: 'Nous rédigeons, examinons et négocions vos contrats, pour que vous sachiez ce que vous signez et soyez protégé si l’autre partie ne respecte pas ses engagements.',
        intro: [
            'Un contrat fixe ce que doit chaque partie et ce qui se passe en cas de manquement. La plupart des litiges naissent de clauses restées floues ou jamais écrites.',
            'Nous intervenons avant la signature, pour prévenir le litige, mais aussi après, lorsque le contrat doit être exécuté, modifié ou résilié.',
        ],
        groups: [
            {
                icon: 'file',
                title: 'Rédaction',
                items: [
                    'Actes sous seing privé de toute nature',
                    'Contrats de vente et avant-contrats',
                    'Contrats d’entreprise et de prestation de services',
                    'Contrats de prêt et reconnaissances de dette',
                ],
            },
            {
                icon: 'shield',
                title: 'Examen avant signature',
                items: [
                    'Examen du projet proposé par l’autre partie',
                    'Repérage des clauses abusives ou risquées',
                    'Clauses de responsabilité, clauses pénales et garanties',
                    'Conditions générales',
                ],
            },
            {
                icon: 'users',
                title: 'Négociation',
                items: [
                    'Représentation lors des négociations',
                    'Modification et renouvellement des contrats',
                    'Transactions et règlements amiables',
                ],
            },
            {
                icon: 'briefcase',
                title: 'Contrats commerciaux',
                items: [
                    'Distribution, agence commerciale et franchise',
                    'Contrats de fourniture et de coopération',
                    'Accords de confidentialité et de non-concurrence',
                ],
            },
            {
                icon: 'building',
                title: 'Contrats immobiliers',
                items: [
                    'Baux d’habitation et baux commerciaux',
                    'Avant-contrats et contrats de vente',
                    'Contrats de construction et de dation en paiement',
                ],
            },
            {
                icon: 'gavel',
                title: 'Litiges contractuels',
                items: [
                    'Résiliation et résolution',
                    'Dommages-intérêts pour inexécution ou exécution défectueuse',
                    'Annulation d’un contrat pour erreur, dol ou violence',
                    'Représentation devant les tribunaux et en arbitrage',
                ],
            },
        ],
        ctaTitle: 'Sur le point de signer un contrat ?',
        ctaText: 'Envoyez-nous le projet, afin que nous l’examinions avant que vous ne vous engagiez.',
    }),
}

/* ── Employment law ───────────────────────────────────────────────────── */

const employment: Localized = {
    gr: page('gr', {
        metaTitle: 'Εργατικό Δίκαιο: Απολύσεις, Αποδοχές, Συμβάσεις | Δαμουλή',
        metaDescription: 'Εργατικό δίκαιο για εργαζομένους και εργοδότες: συμβάσεις εργασίας, απολύσεις και αποζημιώσεις, δεδουλευμένα, παρενόχληση, εργατικά ατυχήματα, συμμόρφωση.',
        title: 'Εργατικό Δίκαιο',
        subtitle: 'Για εργαζομένους και εργοδότες',
        lead: 'Συμβουλεύουμε και εκπροσωπούμε εργαζομένους και επιχειρήσεις σε κάθε στάδιο της εργασιακής σχέσης: από τη σύμβαση έως τη λύση της και τις διαφορές που ακολουθούν.',
        intro: [
            'Το εργατικό δίκαιο ρυθμίζει τη σχέση εργοδότη και εργαζομένου: τους όρους της σύμβασης, τις αποδοχές, τον χρόνο εργασίας, την απόλυση.',
            'Για τον εργαζόμενο, διακυβεύεται το εισόδημα και η θέση του. Για την επιχείρηση, η σωστή τήρηση των κανόνων προλαμβάνει πρόστιμα και δίκες. Χειριζόμαστε και τις δύο πλευρές και γνωρίζουμε πώς σκέφτεται η καθεμία.',
        ],
        groups: [
            {
                icon: 'file',
                title: 'Συμβάσεις εργασίας',
                items: [
                    'Σύνταξη και έλεγχος συμβάσεων εργασίας',
                    'Όροι εμπιστευτικότητας και μη ανταγωνισμού',
                    'Μερική απασχόληση, τηλεργασία και συμβάσεις ορισμένου χρόνου',
                    'Συμβάσεις διευθυντικών στελεχών',
                ],
            },
            {
                icon: 'gavel',
                title: 'Απόλυση και λύση της σύμβασης',
                items: [
                    'Έλεγχος της εγκυρότητας της απόλυσης',
                    'Διεκδίκηση αποζημίωσης απόλυσης',
                    'Αγωγή ακυρότητας απόλυσης και μισθοί υπερημερίας',
                    'Συμφωνίες αποχώρησης',
                ],
            },
            {
                icon: 'scale',
                title: 'Αποδοχές και όροι εργασίας',
                items: [
                    'Διεκδίκηση δεδουλευμένων αποδοχών',
                    'Υπερωρίες, άδειες και επιδόματα',
                    'Βλαπτική μεταβολή των όρων εργασίας',
                ],
            },
            {
                icon: 'shield',
                title: 'Προστασία του εργαζομένου',
                items: [
                    'Βία και παρενόχληση στην εργασία',
                    'Διακρίσεις και ίση μεταχείριση',
                    'Προστασία μητρότητας και γονικές άδειες',
                    'Εργατικά ατυχήματα',
                ],
            },
            {
                icon: 'building',
                title: 'Υποστήριξη εργοδοτών',
                items: [
                    'Κανονισμοί εργασίας και εσωτερικές πολιτικές',
                    'Συμμόρφωση με την εργατική νομοθεσία',
                    'Εκπροσώπηση ενώπιον της Επιθεώρησης Εργασίας',
                    'Αναδιαρθρώσεις και ομαδικές απολύσεις',
                ],
            },
            {
                icon: 'users',
                title: 'Συλλογικές σχέσεις και ασφάλιση',
                items: [
                    'Συλλογικές συμβάσεις εργασίας',
                    'Διαφορές με ασφαλιστικούς φορείς',
                    'Συνταξιοδοτικά ζητήματα',
                ],
            },
        ],
        ctaTitle: 'Αντιμετωπίζετε εργασιακό ζήτημα;',
        ctaText: 'Περιγράψτε μας την περίπτωσή σας, για να δούμε ποιες είναι οι επιλογές σας.',
    }),
    en: page('en', {
        metaTitle: 'Employment Law in Greece: Dismissals, Pay | Damouli Law Firm',
        metaDescription: 'Greek employment law for employees and employers: employment contracts, dismissals and severance, unpaid wages, harassment, accidents at work, compliance.',
        title: 'Employment Law',
        subtitle: 'For employees and employers',
        lead: 'We advise and represent employees and businesses at every stage of the employment relationship: from the contract to its termination and the disputes that follow.',
        intro: [
            'Employment law governs the relationship between employer and employee: the terms of the contract, pay, working time, dismissal.',
            'For the employee, income and position are at stake. For the business, following the rules prevents fines and lawsuits. We act for both sides and know how each one thinks.',
        ],
        groups: [
            {
                icon: 'file',
                title: 'Employment contracts',
                items: [
                    'Drafting and review of employment contracts',
                    'Confidentiality and non-compete terms',
                    'Part-time work, remote work and fixed-term contracts',
                    'Contracts for senior executives',
                ],
            },
            {
                icon: 'gavel',
                title: 'Dismissal and termination',
                items: [
                    'Checking whether a dismissal is valid',
                    'Claims for severance pay',
                    'Actions to annul a dismissal and claims for back pay',
                    'Exit agreements',
                ],
            },
            {
                icon: 'scale',
                title: 'Pay and working conditions',
                items: [
                    'Claims for unpaid wages',
                    'Overtime, leave and allowances',
                    'Unilateral harmful changes to working conditions',
                ],
            },
            {
                icon: 'shield',
                title: 'Protection of the employee',
                items: [
                    'Violence and harassment at work',
                    'Discrimination and equal treatment',
                    'Maternity protection and parental leave',
                    'Accidents at work',
                ],
            },
            {
                icon: 'building',
                title: 'Support for employers',
                items: [
                    'Work regulations and internal policies',
                    'Compliance with employment legislation',
                    'Representation before the Labour Inspectorate',
                    'Restructuring and collective redundancies',
                ],
            },
            {
                icon: 'users',
                title: 'Collective relations and social security',
                items: [
                    'Collective labour agreements',
                    'Disputes with social security funds',
                    'Pension matters',
                ],
            },
        ],
        ctaTitle: 'Facing an issue at work?',
        ctaText: 'Tell us about your situation, so that we can set out your options.',
    }),
    fr: page('fr', {
        metaTitle: 'Droit du travail en Grèce : licenciement, salaires | Damouli',
        metaDescription: 'Droit du travail grec pour salariés et employeurs : contrats de travail, licenciements et indemnités, salaires impayés, harcèlement, accidents du travail.',
        title: 'Droit du travail',
        subtitle: 'Pour les salariés et les employeurs',
        lead: 'Nous conseillons et représentons salariés et entreprises à chaque étape de la relation de travail : du contrat à sa rupture et aux litiges qui s’ensuivent.',
        intro: [
            'Le droit du travail régit la relation entre l’employeur et le salarié : les clauses du contrat, la rémunération, le temps de travail, le licenciement.',
            'Pour le salarié, ce sont le revenu et l’emploi qui sont en jeu. Pour l’entreprise, le respect des règles évite amendes et procès. Nous défendons les deux côtés et savons comment chacun raisonne.',
        ],
        groups: [
            {
                icon: 'file',
                title: 'Contrats de travail',
                items: [
                    'Rédaction et examen des contrats de travail',
                    'Clauses de confidentialité et de non-concurrence',
                    'Temps partiel, télétravail et contrats à durée déterminée',
                    'Contrats des cadres dirigeants',
                ],
            },
            {
                icon: 'gavel',
                title: 'Licenciement et rupture du contrat',
                items: [
                    'Contrôle de la validité du licenciement',
                    'Réclamation de l’indemnité de licenciement',
                    'Action en nullité du licenciement et rappel de salaires',
                    'Accords de départ',
                ],
            },
            {
                icon: 'scale',
                title: 'Rémunération et conditions de travail',
                items: [
                    'Réclamation des salaires impayés',
                    'Heures supplémentaires, congés et primes',
                    'Modification unilatérale défavorable des conditions de travail',
                ],
            },
            {
                icon: 'shield',
                title: 'Protection du salarié',
                items: [
                    'Violence et harcèlement au travail',
                    'Discriminations et égalité de traitement',
                    'Protection de la maternité et congés parentaux',
                    'Accidents du travail',
                ],
            },
            {
                icon: 'building',
                title: 'Accompagnement des employeurs',
                items: [
                    'Règlements intérieurs et politiques internes',
                    'Conformité à la législation du travail',
                    'Représentation devant l’Inspection du travail',
                    'Restructurations et licenciements collectifs',
                ],
            },
            {
                icon: 'users',
                title: 'Relations collectives et sécurité sociale',
                items: [
                    'Conventions collectives de travail',
                    'Litiges avec les caisses de sécurité sociale',
                    'Questions de retraite',
                ],
            },
        ],
        ctaTitle: 'Un problème au travail ?',
        ctaText: 'Décrivez-nous votre situation, afin que nous vous présentions vos options.',
    }),
}

/* ── Corporate transactions ───────────────────────────────────────────── */

const corporate: Localized = {
    gr: page('gr', {
        metaTitle: 'Εταιρικές Συναλλαγές: Εξαγορές, Συγχωνεύσεις | Δαμουλή',
        metaDescription: 'Εταιρικό δίκαιο: εξαγορές και συγχωνεύσεις, νομικός έλεγχος, σύσταση εταιρειών, συμφωνίες εταίρων, εταιρική διακυβέρνηση, αναδιάρθρωση και λύση εταιρειών.',
        title: 'Εταιρικές Συναλλαγές',
        subtitle: 'Εξαγορές, συγχωνεύσεις και εταιρικό δίκαιο',
        lead: 'Υποστηρίζουμε επιχειρήσεις, εταίρους και επενδυτές σε κάθε συναλλαγή που αλλάζει τη μορφή ή την ιδιοκτησία μιας εταιρείας, από τον σχεδιασμό έως την ολοκλήρωσή της.',
        intro: [
            'Μια εξαγορά, μια συγχώνευση ή η είσοδος ενός νέου εταίρου είναι αποφάσεις με μακροχρόνιες συνέπειες. Η αξία της συναλλαγής κρίνεται στις λεπτομέρειες: τι ακριβώς μεταβιβάζεται, ποιος ευθύνεται για το παρελθόν, τι ισχύει αν κάτι δεν πάει όπως συμφωνήθηκε.',
            'Συνεργαζόμαστε με τους οικονομικούς και φορολογικούς σας συμβούλους, ελέγχουμε τους νομικούς κινδύνους και συντάσσουμε τα έγγραφα που τους κατανέμουν με σαφήνεια.',
        ],
        groups: [
            {
                icon: 'briefcase',
                title: 'Εξαγορές και συγχωνεύσεις',
                items: [
                    'Σχεδιασμός της δομής της συναλλαγής',
                    'Συμβάσεις μεταβίβασης μετοχών, μεριδίων και περιουσιακών στοιχείων',
                    'Συγχωνεύσεις, διασπάσεις και μετατροπές εταιρειών',
                    'Υποστήριξη έως την ολοκλήρωση της συναλλαγής',
                ],
            },
            {
                icon: 'shield',
                title: 'Νομικός έλεγχος',
                items: [
                    'Νομικός έλεγχος (due diligence) της εταιρείας-στόχου',
                    'Έλεγχος συμβάσεων, ακινήτων, εργασιακών και εκκρεμών δικών',
                    'Έκθεση ευρημάτων και αποτίμηση των νομικών κινδύνων',
                ],
            },
            {
                icon: 'building',
                title: 'Σύσταση και οργάνωση εταιρειών',
                items: [
                    'Επιλογή του κατάλληλου εταιρικού τύπου',
                    'Σύσταση Α.Ε., Ι.Κ.Ε., Ε.Π.Ε. και προσωπικών εταιρειών',
                    'Καταστατικά και τροποποιήσεις τους',
                    'Καταχωρίσεις στο Γ.Ε.ΜΗ.',
                ],
            },
            {
                icon: 'users',
                title: 'Σχέσεις εταίρων και επενδυτών',
                items: [
                    'Εξωεταιρικές συμφωνίες μετόχων και εταίρων',
                    'Είσοδος επενδυτή και αύξηση κεφαλαίου',
                    'Έξοδος και αποκλεισμός εταίρου',
                    'Διαφορές μεταξύ εταίρων',
                ],
            },
            {
                icon: 'landmark',
                title: 'Εταιρική διακυβέρνηση',
                items: [
                    'Γενικές συνελεύσεις και διοικητικά συμβούλια',
                    'Ευθύνη των μελών της διοίκησης',
                    'Εταιρική συμμόρφωση',
                ],
            },
            {
                icon: 'file',
                title: 'Αναδιάρθρωση και λύση',
                items: [
                    'Αναδιάρθρωση επιχειρήσεων και οφειλών',
                    'Μεταβίβαση επιχείρησης',
                    'Λύση και εκκαθάριση εταιρείας',
                ],
            },
        ],
        ctaTitle: 'Σχεδιάζετε μια εταιρική συναλλαγή;',
        ctaText: 'Μιλήστε μας από την αρχή, για να οργανώσουμε μαζί τα επόμενα βήματα.',
    }),
    en: page('en', {
        metaTitle: 'Corporate Transactions & M&A in Greece | Damouli Law Firm',
        metaDescription: 'Corporate law in Greece: mergers and acquisitions, legal due diligence, company formation, shareholders’ agreements, governance, restructuring and dissolution.',
        title: 'Corporate Transactions',
        subtitle: 'Mergers, acquisitions and company law',
        lead: 'We support businesses, partners and investors in every transaction that changes the form or the ownership of a company, from planning to completion.',
        intro: [
            'An acquisition, a merger or the entry of a new partner is a decision with long-term consequences. The value of the deal is decided in the detail: what exactly is transferred, who answers for the past, and what applies if something does not go as agreed.',
            'We work alongside your financial and tax advisers, check the legal risks, and draft the documents that allocate them clearly.',
        ],
        groups: [
            {
                icon: 'briefcase',
                title: 'Mergers and acquisitions',
                items: [
                    'Structuring the transaction',
                    'Agreements for the transfer of shares and assets',
                    'Mergers, demergers and conversions of companies',
                    'Support through to completion',
                ],
            },
            {
                icon: 'shield',
                title: 'Legal due diligence',
                items: [
                    'Legal due diligence on the target company',
                    'Review of contracts, real estate, employment matters and pending litigation',
                    'Report of findings and assessment of the legal risks',
                ],
            },
            {
                icon: 'building',
                title: 'Company formation and organisation',
                items: [
                    'Choosing the right type of company',
                    'Formation of S.A., I.K.E. (private company), E.P.E. (limited liability) companies and partnerships',
                    'Articles of association and their amendment',
                    'Filings with the General Commercial Registry (G.E.MI.)',
                ],
            },
            {
                icon: 'users',
                title: 'Partners and investors',
                items: [
                    'Shareholders’ and partners’ agreements',
                    'Entry of an investor and capital increases',
                    'Exit and exclusion of a partner',
                    'Disputes between partners',
                ],
            },
            {
                icon: 'landmark',
                title: 'Corporate governance',
                items: [
                    'General meetings and boards of directors',
                    'Liability of directors',
                    'Corporate compliance',
                ],
            },
            {
                icon: 'file',
                title: 'Restructuring and dissolution',
                items: [
                    'Restructuring of businesses and debts',
                    'Transfer of a business',
                    'Dissolution and liquidation of a company',
                ],
            },
        ],
        ctaTitle: 'Planning a corporate transaction?',
        ctaText: 'Talk to us from the start, so that we can organise the next steps together.',
    }),
    fr: page('fr', {
        metaTitle: 'Opérations sociétaires et fusions-acquisitions | Damouli',
        metaDescription: 'Droit des sociétés en Grèce : fusions-acquisitions, audit juridique, constitution de sociétés, pactes d’associés, gouvernance, restructuration et dissolution.',
        title: 'Opérations sociétaires',
        subtitle: 'Fusions, acquisitions et droit des sociétés',
        lead: 'Nous accompagnons entreprises, associés et investisseurs dans toute opération qui modifie la forme ou la propriété d’une société, de sa préparation à sa réalisation.',
        intro: [
            'Une acquisition, une fusion ou l’entrée d’un nouvel associé sont des décisions aux conséquences durables. La valeur de l’opération se joue dans le détail : ce qui est exactement cédé, qui répond du passé, ce qui s’applique si tout ne se passe pas comme convenu.',
            'Nous travaillons avec vos conseillers financiers et fiscaux, vérifions les risques juridiques et rédigeons les actes qui les répartissent clairement.',
        ],
        groups: [
            {
                icon: 'briefcase',
                title: 'Fusions et acquisitions',
                items: [
                    'Structuration de l’opération',
                    'Contrats de cession d’actions, de parts et d’actifs',
                    'Fusions, scissions et transformations de sociétés',
                    'Accompagnement jusqu’à la réalisation de l’opération',
                ],
            },
            {
                icon: 'shield',
                title: 'Audit juridique',
                items: [
                    'Audit juridique (due diligence) de la société cible',
                    'Examen des contrats, des biens immobiliers, des questions sociales et des litiges en cours',
                    'Rapport de constatations et évaluation des risques juridiques',
                ],
            },
            {
                icon: 'building',
                title: 'Constitution et organisation des sociétés',
                items: [
                    'Choix de la forme sociale adaptée',
                    'Constitution de sociétés anonymes (A.E.), de sociétés privées (I.K.E.), de S.A.R.L. (E.P.E.) et de sociétés de personnes',
                    'Statuts et modifications statutaires',
                    'Formalités au Registre général du commerce (G.E.MI.)',
                ],
            },
            {
                icon: 'users',
                title: 'Associés et investisseurs',
                items: [
                    'Pactes d’actionnaires et d’associés',
                    'Entrée d’un investisseur et augmentation de capital',
                    'Retrait et exclusion d’un associé',
                    'Litiges entre associés',
                ],
            },
            {
                icon: 'landmark',
                title: 'Gouvernance d’entreprise',
                items: [
                    'Assemblées générales et conseils d’administration',
                    'Responsabilité des dirigeants',
                    'Conformité',
                ],
            },
            {
                icon: 'file',
                title: 'Restructuration et dissolution',
                items: [
                    'Restructuration d’entreprises et de dettes',
                    'Cession d’entreprise',
                    'Dissolution et liquidation de la société',
                ],
            },
        ],
        ctaTitle: 'Vous préparez une opération sociétaire ?',
        ctaText: 'Parlez-nous-en dès le départ, afin que nous organisions ensemble les prochaines étapes.',
    }),
}

export const AREA_PAGES: { [path: string]: Localized } = {
    [CIVIL_PATH]: civil,
    [CONTRACT_PATH]: contract,
    [EMPLOYMENT_PATH]: employment,
    [CORPORATE_PATH]: corporate,
}
