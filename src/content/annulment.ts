// Copy for the annulment cases page and its home page teaser.
//
// Kept out of messages/*.json on purpose: the locale layout ships every message
// to the browser on every page, and only one page needs this text.
//
// The legal statements were checked in December 2026 against:
//   - Presidential Decree 18/1989 arts. 45, 46, 48 and 52 (art. 52 as replaced by Law 5119/2024)
//   - Law 702/1977 arts. 1, 5 and 5A as amended by Laws 5119/2024, 5172/2025 and 5197/2025
// A lawyer of the firm should review the page before it is published.
// Update `updated` / `updatedISO` whenever the text is reviewed.
import type { IconName } from '@/components/Icon/Icon'

type TitledText = { title: string; text: string }
type CaseItem = TitledText & { icon: IconName }

export type AnnulmentContent = {
    meta: { title: string; description: string }
    breadcrumbHome: string
    hero: { return_btn: string; title: string; title_b: string; text: string }
    updated: string
    updatedISO: string
    cases: { title: string; items: CaseItem[] }
    steps: { label: string; prev: string; next: string }
    deadlines: { title: string; head: [string, string]; rows: [string, string][]; notes: string[] }
    court: { title: string; items: TitledText[] }
    grounds: { title: string; items: string[] }
    documents: { title: string; items: string[] }
    faq: { title: string; items: { q: string; a: string }[] }
    disclaimer: string
    cta: { title: string; text: string; btn: string }
    teaser: { eyebrow: string; title: string; text: string; points: { icon: IconName; label: string }[]; btn: string }
}

const gr: AnnulmentContent = {
    meta: {
        title: 'Αίτηση Ακύρωσης & Ακυρωτικές Υποθέσεις | Δαμουλή, Αθήνα',
        description: 'Ακυρωτικές υποθέσεις και αίτηση ακύρωσης κατά διοικητικών πράξεων: προθεσμία 60 ημερών, αρμόδιο δικαστήριο, λόγοι ακύρωσης και αναστολή εκτέλεσης.',
    },
    breadcrumbHome: 'Αρχική',
    hero: {
        return_btn: 'Επιστροφή Αρχική',
        title: 'Ακυρωτικές Υποθέσεις',
        title_b: 'Αίτηση Ακύρωσης',
        text: 'Με την αίτηση ακύρωσης ζητάτε από το δικαστήριο να ακυρώσει μια παράνομη πράξη ή παράλειψη της Διοίκησης.',
    },
    updated: 'Τελευταία ενημέρωση: Δεκέμβριος 2026',
    updatedISO: '2026-12-24',
    cases: {
        title: 'Ποιες πράξεις προσβάλλονται',
        items: [
            { icon: 'briefcase', title: 'Υπηρεσιακή κατάσταση υπαλλήλων', text: 'Κρίσεις, προαγωγές, μεταθέσεις, απολύσεις' },
            { icon: 'users', title: 'Διορισμοί και προσλήψεις', text: 'Αποκλεισμός, μοριοδότηση, κατάταξη' },
            { icon: 'shield', title: 'Ένοπλες Δυνάμεις και Σώματα Ασφαλείας', text: 'Κρίσεις, μεταθέσεις, αποστρατεία' },
            { icon: 'building', title: 'Πολεοδομία και περιβάλλον', text: 'Οικοδομικές άδειες, απαλλοτριώσεις' },
            { icon: 'file', title: 'Άδειες διαμονής και ιθαγένεια', text: 'Απορρίψεις, ανακλήσεις, επιστροφές' },
            { icon: 'graduation', title: 'Εκπαίδευση και τίτλοι σπουδών', text: 'Αναγνώριση τίτλων, αποκλεισμός υποψηφίων' },
        ],
    },
    steps: { label: 'Οδηγός σε 4 βήματα', prev: 'Προηγούμενο', next: 'Επόμενο' },
    deadlines: {
        title: 'Προθεσμίες',
        head: ['Ενέργεια', 'Προθεσμία'],
        rows: [
            ['Αίτηση ακύρωσης κατά πράξης', '60 ημέρες από την κοινοποίηση, τη δημοσίευση ή την πλήρη γνώση'],
            ['Αίτηση ακύρωσης κατά παράλειψης', '60 ημέρες, κατά κανόνα μετά από τρίμηνη σιωπή της Διοίκησης'],
            ['Ενδικοφανής προσφυγή', 'Όση ορίζει ο ειδικός νόμος, ενίοτε λίγες ημέρες'],
        ],
        notes: [
            'Όπου ο νόμος επιβάλλει ενδικοφανή προσφυγή, πρέπει να ασκηθεί πρώτα.',
            'Η αίτηση ακύρωσης κατά κανόνα δεν αναστέλλει την πράξη. Χρειάζεται χωριστή αίτηση αναστολής.',
        ],
    },
    court: {
        title: 'Αρμόδιο δικαστήριο',
        items: [
            { title: 'Συμβούλιο της Επικρατείας', text: 'Γενική αρμοδιότητα, κανονιστικές πράξεις' },
            { title: 'Τριμελές Διοικητικό Εφετείο', text: 'Μεταξύ άλλων, υπάλληλοι Δημοσίου, δήμων και ΝΠΔΔ' },
            { title: 'Τριμελές Διοικητικό Πρωτοδικείο', text: 'Μεταξύ άλλων, στελέχη Ενόπλων Δυνάμεων, πλην ανώτατων' },
        ],
    },
    grounds: {
        title: 'Λόγοι ακύρωσης',
        items: ['Αναρμοδιότητα του οργάνου', 'Παράβαση ουσιώδους τύπου', 'Παράβαση νόμου', 'Κατάχρηση εξουσίας'],
    },
    documents: {
        title: 'Τι να έχετε μαζί σας',
        items: ['Την πράξη που σας αφορά', 'Την ημερομηνία κοινοποίησης', 'Αιτήσεις και προσφυγές που υποβάλατε', 'Τις απαντήσεις της υπηρεσίας'],
    },
    faq: {
        title: 'Συχνές ερωτήσεις',
        items: [
            { q: 'Τι διαφέρει η αίτηση ακύρωσης από την προσφυγή;', a: 'Στην αίτηση ακύρωσης το δικαστήριο ελέγχει μόνο τη νομιμότητα της πράξης. Στην προσφυγή ουσίας μπορεί να εξετάσει και την ουσία της υπόθεσης και να τροποποιήσει την πράξη.' },
            { q: 'Αν ακυρωθεί η πράξη, παίρνω αυτόματα αυτό που ζήτησα;', a: 'Όχι κατ’ ανάγκη. Η ακύρωση συνήθως υποχρεώνει τη Διοίκηση να κρίνει ξανά την υπόθεση χωρίς το σφάλμα που διαπίστωσε το δικαστήριο.' },
            { q: 'Τι γίνεται αν η υπηρεσία δεν απαντά στην αίτησή μου;', a: 'Αν ο νόμος την υποχρεώνει να ενεργήσει, η σιωπή αποτελεί παράλειψη οφειλόμενης νόμιμης ενέργειας και προσβάλλεται επίσης με αίτηση ακύρωσης. Αν δεν ορίζεται άλλη προθεσμία, η παράλειψη συντελείται με την πάροδο τριών μηνών.' },
            { q: 'Χωρεί έφεση κατά της απόφασης;', a: 'Εξαρτάται από την κατηγορία της υπόθεσης. Για αρκετές διαφορές που δικάζουν τα διοικητικά δικαστήρια ο νόμος αποκλείει την έφεση, με εξαιρέσεις όπως η λύση της υπαλληλικής σχέσης και η αναγνώριση τίτλων σπουδών της αλλοδαπής. Όπου επιτρέπεται, ασκείται στο Συμβούλιο της Επικρατείας.' },
        ],
    },
    disclaimer: 'Γενικές πληροφορίες, όχι νομική συμβουλή.',
    cta: {
        title: 'Λάβατε απόφαση που σας αδικεί;',
        text: 'Στείλτε μας την πράξη, για να ελέγξουμε πρώτα τις προθεσμίες.',
        btn: 'Επικοινωνήστε μαζί μας',
    },
    teaser: {
        eyebrow: 'Διοικητικό Δίκαιο',
        title: 'Ακυρωτικές Υποθέσεις – Αίτηση Ακύρωσης',
        text: 'Αναλαμβάνουμε την προσβολή παράνομων διοικητικών πράξεων ενώπιον του Συμβουλίου της Επικρατείας, των διοικητικών δικαστηρίων και των αρμόδιων αρχών.',
        points: [
            { icon: 'briefcase', label: 'Υπηρεσιακή κατάσταση υπαλλήλων' },
            { icon: 'users', label: 'Διορισμοί και προσλήψεις' },
            { icon: 'building', label: 'Πολεοδομία και περιβάλλον' },
            { icon: 'graduation', label: 'Εκπαίδευση και τίτλοι σπουδών' },
        ],
        btn: 'Προθεσμίες και διαδικασία',
    },
}

const en: AnnulmentContent = {
    meta: {
        title: 'Annulment of Administrative Acts in Greece | Damouli Law Firm',
        description: 'Applications for annulment against administrative acts in Greece: the 60-day deadline, competent court, grounds for annulment and suspension.',
    },
    breadcrumbHome: 'Home',
    hero: {
        return_btn: 'Return Home',
        title: 'Annulment Cases',
        title_b: 'Application for Annulment',
        text: 'An application for annulment asks the court to annul an unlawful act, or failure to act, of the Greek administration.',
    },
    updated: 'Last updated: December 2026',
    updatedISO: '2026-12-24',
    cases: {
        title: 'Which acts can be challenged',
        items: [
            { icon: 'briefcase', title: 'Public employees’ service status', text: 'Evaluations, promotions, transfers, dismissals' },
            { icon: 'users', title: 'Appointments and recruitment', text: 'Exclusion, scoring, ranking' },
            { icon: 'shield', title: 'Armed Forces and security services', text: 'Evaluations, transfers, retirement' },
            { icon: 'building', title: 'Planning and environment', text: 'Building permits, expropriations' },
            { icon: 'file', title: 'Residence permits and citizenship', text: 'Refusals, withdrawals, return decisions' },
            { icon: 'graduation', title: 'Education and qualifications', text: 'Degree recognition, exclusion of candidates' },
        ],
    },
    steps: { label: 'Guide in 4 steps', prev: 'Previous', next: 'Next' },
    deadlines: {
        title: 'Deadlines',
        head: ['Step', 'Deadline'],
        rows: [
            ['Application against an act', '60 days from notification, publication or full knowledge'],
            ['Application against a failure to act', '60 days, as a rule after three months of silence'],
            ['Internal administrative appeal', 'As set by the specific law, sometimes a few days'],
        ],
        notes: [
            'Where the law requires an internal appeal, it must be filed first.',
            'As a rule, the application does not suspend the act. A separate application for suspension is needed.',
        ],
    },
    court: {
        title: 'Competent court',
        items: [
            { title: 'Council of State', text: 'General jurisdiction, regulatory acts' },
            { title: 'Administrative Court of Appeal', text: 'Among others, employees of the State, municipalities and public bodies' },
            { title: 'Administrative Court of First Instance', text: 'Among others, Armed Forces personnel, except the highest ranks' },
        ],
    },
    grounds: {
        title: 'Grounds for annulment',
        items: ['Lack of competence', 'Breach of an essential procedural requirement', 'Breach of law', 'Misuse of power'],
    },
    documents: {
        title: 'What to bring',
        items: ['The act concerning you', 'The date of notification', 'Requests and appeals you have filed', 'The authority’s replies'],
    },
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'How does it differ from a substantive appeal?', a: 'In annulment proceedings the court reviews only whether the act is lawful. In a substantive appeal (prosfygi) it can also examine the merits and amend the act.' },
            { q: 'If the act is annulled, do I automatically get what I asked for?', a: 'Not necessarily. Annulment usually obliges the administration to decide again without the error the court found.' },
            { q: 'What if the authority does not answer my request?', a: 'If the law obliges it to act, silence is an unlawful failure to act, which can also be challenged by an application for annulment. Unless another period is set, the failure is complete after three months.' },
            { q: 'Can the judgment be appealed?', a: 'It depends on the category. For several disputes heard by the administrative courts the law excludes an appeal, with exceptions such as termination of public employment and recognition of foreign degrees. Where allowed, the appeal goes to the Council of State.' },
        ],
    },
    disclaimer: 'General information, not legal advice.',
    cta: {
        title: 'Have you received an unlawful decision?',
        text: 'Send us the act, so that we can check the deadlines first.',
        btn: 'Contact us',
    },
    teaser: {
        eyebrow: 'Administrative Law',
        title: 'Annulment Cases – Application for Annulment',
        text: 'We challenge unlawful administrative acts before the Council of State, the administrative courts and the competent authorities.',
        points: [
            { icon: 'briefcase', label: 'Public employees’ service status' },
            { icon: 'users', label: 'Appointments and recruitment' },
            { icon: 'building', label: 'Planning and environment' },
            { icon: 'graduation', label: 'Education and qualifications' },
        ],
        btn: 'Deadlines and procedure',
    },
}

const fr: AnnulmentContent = {
    meta: {
        title: 'Recours en annulation d’actes administratifs en Grèce | Damouli',
        description: 'Recours en annulation contre les actes administratifs en Grèce : délai de 60 jours, tribunal compétent, moyens d’annulation et sursis à exécution.',
    },
    breadcrumbHome: 'Accueil',
    hero: {
        return_btn: 'Retour à l’accueil',
        title: 'Contentieux de l’annulation',
        title_b: 'Recours en annulation',
        text: 'Le recours en annulation demande au tribunal d’annuler un acte illégal, ou une abstention illégale, de l’administration grecque.',
    },
    updated: 'Dernière mise à jour : décembre 2026',
    updatedISO: '2026-12-24',
    cases: {
        title: 'Quels actes peuvent être contestés',
        items: [
            { icon: 'briefcase', title: 'Situation des agents publics', text: 'Évaluations, promotions, mutations, licenciements' },
            { icon: 'users', title: 'Nominations et recrutements', text: 'Exclusion, notation, classement' },
            { icon: 'shield', title: 'Forces armées et forces de sécurité', text: 'Évaluations, mutations, mise à la retraite' },
            { icon: 'building', title: 'Urbanisme et environnement', text: 'Permis de construire, expropriations' },
            { icon: 'file', title: 'Titres de séjour et nationalité', text: 'Refus, retraits, décisions de retour' },
            { icon: 'graduation', title: 'Éducation et diplômes', text: 'Reconnaissance de diplômes, exclusion de candidats' },
        ],
    },
    steps: { label: 'Guide en 4 étapes', prev: 'Précédent', next: 'Suivant' },
    deadlines: {
        title: 'Délais',
        head: ['Démarche', 'Délai'],
        rows: [
            ['Recours contre un acte', '60 jours à compter de la notification, de la publication ou de la pleine connaissance'],
            ['Recours contre une abstention', '60 jours, en principe après trois mois de silence'],
            ['Recours administratif préalable', 'Selon la loi applicable, parfois quelques jours'],
        ],
        notes: [
            'Lorsque la loi impose un recours préalable, il doit être exercé d’abord.',
            'En principe, le recours ne suspend pas l’acte. Une demande distincte de sursis est nécessaire.',
        ],
    },
    court: {
        title: 'Tribunal compétent',
        items: [
            { title: 'Conseil d’État', text: 'Compétence générale, actes réglementaires' },
            { title: 'Cour administrative d’appel', text: 'Entre autres, agents de l’État, des communes et des organismes publics' },
            { title: 'Tribunal administratif de première instance', text: 'Entre autres, personnel des forces armées, sauf rangs les plus élevés' },
        ],
    },
    grounds: {
        title: 'Moyens d’annulation',
        items: ['Incompétence', 'Vice de forme substantiel', 'Violation de la loi', 'Détournement de pouvoir'],
    },
    documents: {
        title: 'Que préparer',
        items: ['L’acte qui vous concerne', 'La date de notification', 'Vos demandes et recours déjà déposés', 'Les réponses de l’administration'],
    },
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Quelle différence avec le recours de pleine juridiction ?', a: 'Dans le recours en annulation, le tribunal contrôle uniquement la légalité de l’acte. Dans le recours de pleine juridiction (prosfygi), il peut aussi examiner le fond et modifier l’acte.' },
            { q: 'Si l’acte est annulé, ai-je automatiquement gain de cause sur ma demande ?', a: 'Pas nécessairement. L’annulation oblige en général l’administration à statuer à nouveau sans l’erreur constatée par le tribunal.' },
            { q: 'Que faire si l’administration ne répond pas ?', a: 'Si la loi l’oblige à agir, son silence constitue une abstention illégale, elle aussi susceptible d’un recours en annulation. Sauf autre délai, l’abstention est constituée après trois mois.' },
            { q: 'Le jugement est-il susceptible d’appel ?', a: 'Cela dépend de la catégorie. Pour plusieurs litiges jugés par les tribunaux administratifs, la loi exclut l’appel, sauf exceptions comme la fin de fonctions d’un agent public et la reconnaissance de diplômes étrangers. Lorsqu’il est ouvert, l’appel est porté devant le Conseil d’État.' },
        ],
    },
    disclaimer: 'Informations générales, et non un conseil juridique.',
    cta: {
        title: 'Vous avez reçu une décision illégale ?',
        text: 'Envoyez-nous l’acte, afin que nous vérifiions d’abord les délais.',
        btn: 'Contactez-nous',
    },
    teaser: {
        eyebrow: 'Droit administratif',
        title: 'Contentieux de l’annulation – Recours en annulation',
        text: 'Nous contestons les actes administratifs illégaux devant le Conseil d’État, les juridictions administratives et les autorités compétentes.',
        points: [
            { icon: 'briefcase', label: 'Situation des agents publics' },
            { icon: 'users', label: 'Nominations et recrutements' },
            { icon: 'building', label: 'Urbanisme et environnement' },
            { icon: 'graduation', label: 'Éducation et diplômes' },
        ],
        btn: 'Délais et procédure',
    },
}

const CONTENT: { [locale: string]: AnnulmentContent } = { gr, en, fr }

export function getAnnulmentContent(locale: string): AnnulmentContent {
    return CONTENT[locale] ?? en
}
