// Copy for the annulment cases page and its home page teaser.
//
// Kept out of messages/*.json on purpose: the locale layout ships every message
// to the browser on every page, and this is long text only one page needs.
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
    intro: { title: string; paragraphs: string[] }
    cases: { title: string; subtitle: string; items: CaseItem[] }
    deadlines: { title: string; intro: string; head: [string, string]; rows: [string, string][]; note: string }
    court: { title: string; paragraphs: string[] }
    grounds: { title: string; intro: string; items: TitledText[] }
    steps: { title: string; items: TitledText[] }
    suspension: { title: string; paragraphs: string[] }
    documents: { title: string; items: string[] }
    faq: { title: string; items: { q: string; a: string }[] }
    sources: { title: string; items: string[] }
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
        text: 'Μια παράνομη απόφαση της Διοίκησης μπορεί να ακυρωθεί από το δικαστήριο. Οι προθεσμίες όμως είναι σύντομες, και ορισμένες μετρούν σε ημέρες.\n\nΕδώ θα βρείτε ποιες πράξεις προσβάλλονται, σε ποιο δικαστήριο και μέσα σε πόσο χρόνο.',
    },
    updated: 'Τελευταία ενημέρωση: Δεκέμβριος 2026',
    updatedISO: '2026-12-24',
    intro: {
        title: 'Τι είναι η αίτηση ακύρωσης',
        paragraphs: [
            'Η αίτηση ακύρωσης είναι το ένδικο βοήθημα με το οποίο ζητείται από το δικαστήριο να ακυρώσει μια παράνομη εκτελεστή πράξη της Διοίκησης, ή την παράλειψή της να ενεργήσει ενώ ο νόμος την υποχρεώνει.',
            'Το δικαστήριο ελέγχει αν η πράξη είναι νόμιμη. Δεν αποφασίζει το ίδιο στη θέση της Διοίκησης. Αν η πράξη ακυρωθεί, παύει να ισχύει αναδρομικά και η Διοίκηση οφείλει να συμμορφωθεί και να κρίνει εκ νέου, όπου απαιτείται, σύμφωνα με την απόφαση.',
            'Διαφορετική διαδρομή ακολουθούν οι διαφορές ουσίας, όπως οι φορολογικές υποθέσεις και οι χρηματικές αξιώσεις κατά του Δημοσίου. Εκεί ασκείται προσφυγή ή αγωγή.',
        ],
    },
    cases: {
        title: 'Ποιες πράξεις προσβάλλονται με αίτηση ακύρωσης',
        subtitle: 'Συνηθισμένες κατηγορίες πράξεων που οδηγούν σε ακυρωτική δίκη.',
        items: [
            { icon: 'briefcase', title: 'Υπηρεσιακή κατάσταση υπαλλήλων', text: 'Κρίσεις, προαγωγές, μεταθέσεις, μετατάξεις και λύση της υπαλληλικής σχέσης στο Δημόσιο, στους δήμους και σε ΝΠΔΔ.' },
            { icon: 'users', title: 'Διορισμοί και προσλήψεις', text: 'Αποκλεισμός από διαδικασία πρόσληψης, εσφαλμένη μοριοδότηση ή κατάταξη και παράλειψη διορισμού.' },
            { icon: 'shield', title: 'Ένοπλες Δυνάμεις και Σώματα Ασφαλείας', text: 'Δυσμενείς κρίσεις, μεταθέσεις, αποστρατεία, απόταξη και μονιμοποίηση στελεχών.' },
            { icon: 'building', title: 'Πολεοδομία και περιβάλλον', text: 'Οικοδομικές άδειες, χαρακτηρισμοί ακινήτων, απαλλοτριώσεις και περιβαλλοντικοί όροι.' },
            { icon: 'file', title: 'Άδειες διαμονής και ιθαγένεια', text: 'Απόρριψη ή ανάκληση άδειας διαμονής, απορρίψεις αιτήσεων πολιτογράφησης και αποφάσεις επιστροφής.' },
            { icon: 'graduation', title: 'Εκπαίδευση και τίτλοι σπουδών', text: 'Αναγνώριση τίτλων της αλλοδαπής, αποκλεισμός υποψηφίων και πράξεις εκπαιδευτικών ιδρυμάτων.' },
        ],
    },
    deadlines: {
        title: 'Προθεσμίες που δεν πρέπει να χαθούν',
        intro: 'Σε ορισμένες υποθέσεις ο νόμος επιβάλλει πρώτα ενδικοφανή προσφυγή. Αν δεν ασκηθεί, η αίτηση ακύρωσης απορρίπτεται ως απαράδεκτη.',
        head: ['Ενέργεια', 'Προθεσμία'],
        rows: [
            ['Αίτηση ακύρωσης κατά πράξης', '60 ημέρες από την επομένη της κοινοποίησης, της δημοσίευσης (όπου την επιβάλλει ο νόμος) ή της πλήρους γνώσης της πράξης'],
            ['Αίτηση ακύρωσης κατά παράλειψης', '60 ημέρες αφότου συντελεστεί η παράλειψη. Αν ο νόμος δεν ορίζει ειδική προθεσμία, αυτό συμβαίνει μετά από τρίμηνη σιωπή της Διοίκησης'],
            ['Ενδικοφανής προσφυγή', 'Όση ορίζει ο ειδικός νόμος, σε ορισμένες περιπτώσεις μόλις λίγες ημέρες'],
        ],
        note: 'Κρατήστε το αποδεικτικό κοινοποίησης, γιατί από εκεί ξεκινά ο υπολογισμός. Ειδικοί νόμοι μπορεί να ορίζουν διαφορετικές προθεσμίες.',
    },
    court: {
        title: 'Ποιο δικαστήριο είναι αρμόδιο',
        paragraphs: [
            'Το Συμβούλιο της Επικρατείας έχει τη γενική ακυρωτική αρμοδιότητα και εκδικάζει, μεταξύ άλλων, τις αιτήσεις κατά κανονιστικών πράξεων.',
            'Πολλές κατηγορίες ατομικών πράξεων έχουν ανατεθεί στο Τριμελές Διοικητικό Εφετείο. Εκεί υπάγονται, για παράδειγμα, ο διορισμός και η υπηρεσιακή κατάσταση των υπαλλήλων του Δημοσίου, των δήμων και των ΝΠΔΔ.',
            'Από το 2024 και το 2025 ορισμένες κατηγορίες υπάγονται στο Τριμελές Διοικητικό Πρωτοδικείο, όπως η νομοθεσία για τα όπλα, η αθλητική νομοθεσία και, με εξαίρεση τους ανώτατους βαθμούς, η υπηρεσιακή κατάσταση των στελεχών των Ενόπλων Δυνάμεων. Παλαιότερες πληροφορίες για την αρμοδιότητα μπορεί επομένως να μην ισχύουν.',
        ],
    },
    grounds: {
        title: 'Λόγοι ακύρωσης',
        intro: 'Η αίτηση πρέπει να στηρίζεται σε συγκεκριμένο νομικό σφάλμα. Οι λόγοι ακύρωσης είναι τέσσερις:',
        items: [
            { title: 'Αναρμοδιότητα', text: 'Η πράξη εκδόθηκε από όργανο που δεν είχε την εξουσία να την εκδώσει.' },
            { title: 'Παράβαση ουσιώδους τύπου', text: 'Παραλείφθηκε βασικό βήμα της διαδικασίας, όπως η προηγούμενη ακρόαση ή μια υποχρεωτική γνωμοδότηση.' },
            { title: 'Παράβαση νόμου', text: 'Εφαρμόστηκε εσφαλμένα ο νόμος, ή η αιτιολογία λείπει, είναι ανεπαρκής ή αντιφάσκει με τα στοιχεία του φακέλου.' },
            { title: 'Κατάχρηση εξουσίας', text: 'Η πράξη υπηρετεί σκοπό διαφορετικό από εκείνον για τον οποίο δόθηκε η αρμοδιότητα.' },
        ],
    },
    steps: {
        title: 'Πώς εξελίσσεται η υπόθεση',
        items: [
            { title: 'Έλεγχος πράξης και προθεσμιών', text: 'Εξετάζουμε την πράξη, την ημερομηνία κοινοποίησης και αν απαιτείται ενδικοφανής προσφυγή.' },
            { title: 'Πρόσβαση στον φάκελο', text: 'Ζητούνται τα έγγραφα, οι γνωμοδοτήσεις και τα πρακτικά στα οποία στηρίχθηκε η Διοίκηση.' },
            { title: 'Ενδικοφανής προσφυγή', text: 'Όπου προβλέπεται, ασκείται εμπρόθεσμα και με πλήρη ανάπτυξη των ισχυρισμών.' },
            { title: 'Αίτηση ακύρωσης και αναστολής', text: 'Κατατίθεται η αίτηση ακύρωσης και, αν υπάρχει κίνδυνος σοβαρής βλάβης, χωριστή αίτηση αναστολής.' },
            { title: 'Συζήτηση, απόφαση και συμμόρφωση', text: 'Μετά την ακυρωτική απόφαση παρακολουθείται η συμμόρφωση της Διοίκησης.' },
        ],
    },
    suspension: {
        title: 'Αναστολή εκτέλεσης',
        paragraphs: [
            'Η κατάθεση της αίτησης ακύρωσης κατά κανόνα δεν σταματά από μόνη της την εφαρμογή της πράξης.',
            'Με χωριστή αίτηση αναστολής μπορεί να ζητηθεί η προσωρινή αναστολή της πράξης, όταν η άμεση εκτέλεσή της θα προκαλούσε ανεπανόρθωτη ή δυσχερώς επανορθώσιμη βλάβη, ή όταν η αίτηση ακύρωσης είναι προδήλως βάσιμη. Το δικαστήριο σταθμίζει και το δημόσιο συμφέρον.',
        ],
    },
    documents: {
        title: 'Τι να έχετε μαζί σας στο πρώτο ραντεβού',
        items: [
            'Την πράξη ή την απόφαση που σας αφορά',
            'Το αποδεικτικό ή την ημερομηνία κοινοποίησης',
            'Αντίγραφο της αίτησης ή της προσφυγής που έχετε ήδη υποβάλει, με τον αριθμό πρωτοκόλλου',
            'Τις απαντήσεις και την αλληλογραφία με την υπηρεσία',
            'Κάθε έγγραφο που δείχνει τη βλάβη σας ή το λάθος της Διοίκησης',
        ],
    },
    faq: {
        title: 'Συχνές ερωτήσεις',
        items: [
            { q: 'Ποια είναι η προθεσμία για την αίτηση ακύρωσης;', a: 'Κατά κανόνα 60 ημέρες από την επομένη της κοινοποίησης ή της πλήρους γνώσης της πράξης. Αν προβλέπεται ενδικοφανής προσφυγή, πρέπει πρώτα να ασκηθεί εκείνη, μέσα στη δική της προθεσμία.' },
            { q: 'Σε ποιο δικαστήριο κατατίθεται;', a: 'Εξαρτάται από το είδος της πράξης. Αρμόδιο μπορεί να είναι το Συμβούλιο της Επικρατείας, το Τριμελές Διοικητικό Εφετείο ή το Τριμελές Διοικητικό Πρωτοδικείο.' },
            { q: 'Τι διαφέρει η αίτηση ακύρωσης από την προσφυγή;', a: 'Στην αίτηση ακύρωσης το δικαστήριο ελέγχει μόνο τη νομιμότητα της πράξης. Στην προσφυγή ουσίας μπορεί να εξετάσει και την ουσία της υπόθεσης και να τροποποιήσει την πράξη.' },
            { q: 'Αν ακυρωθεί η πράξη, παίρνω αυτόματα αυτό που ζήτησα;', a: 'Όχι κατ’ ανάγκη. Η ακύρωση συνήθως υποχρεώνει τη Διοίκηση να κρίνει ξανά την υπόθεση χωρίς το σφάλμα που διαπίστωσε το δικαστήριο.' },
            { q: 'Τι γίνεται αν η υπηρεσία δεν απαντά στην αίτησή μου;', a: 'Αν ο νόμος την υποχρεώνει να ενεργήσει, η σιωπή αποτελεί παράλειψη οφειλόμενης νόμιμης ενέργειας και προσβάλλεται επίσης με αίτηση ακύρωσης. Αν δεν ορίζεται άλλη προθεσμία, η παράλειψη συντελείται με την πάροδο τριών μηνών.' },
            { q: 'Χωρεί έφεση κατά της απόφασης;', a: 'Εξαρτάται από την κατηγορία της υπόθεσης. Για αρκετές διαφορές που δικάζουν τα διοικητικά δικαστήρια ο νόμος αποκλείει την έφεση, με εξαιρέσεις όπως η λύση της υπαλληλικής σχέσης και η αναγνώριση τίτλων σπουδών της αλλοδαπής. Όπου επιτρέπεται, ασκείται στο Συμβούλιο της Επικρατείας.' },
        ],
    },
    sources: {
        title: 'Νομοθεσία',
        items: [
            'Π.δ. 18/1989, άρθρα 45, 46, 48 και 52',
            'Ν. 702/1977, άρθρα 1, 5 και 5Α, όπως τροποποιήθηκαν με τους ν. 5119/2024, ν. 5172/2025 και ν. 5197/2025',
        ],
    },
    disclaimer: 'Οι πληροφορίες είναι γενικές και δεν αποτελούν νομική συμβουλή. Κάθε υπόθεση χρειάζεται εξατομικευμένο έλεγχο, ιδίως ως προς τις προθεσμίες.',
    cta: {
        title: 'Λάβατε απόφαση που σας αδικεί;',
        text: 'Στείλτε μας την πράξη και την ημερομηνία κοινοποίησης, για να ελέγξουμε πρώτα τις προθεσμίες.',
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
        text: 'A court can annul an unlawful decision of the administration. The deadlines are short, though, and some are counted in days.\n\nThis page explains which acts can be challenged, in which court and by when.',
    },
    updated: 'Last updated: December 2026',
    updatedISO: '2026-12-24',
    intro: {
        title: 'What an application for annulment is',
        paragraphs: [
            'The application for annulment (aitisi akyrosis) asks the court to annul an unlawful enforceable act of the Greek administration, or its failure to act where the law requires it to.',
            'The court reviews whether the act is lawful. It does not decide in the administration’s place. If the act is annulled, it ceases to have effect retroactively, and the administration must comply and, where needed, decide again in line with the judgment.',
            'Disputes on the merits, such as tax cases and money claims against the State, follow a different route.',
        ],
    },
    cases: {
        title: 'Which acts can be challenged',
        subtitle: 'Common categories of acts that lead to annulment proceedings.',
        items: [
            { icon: 'briefcase', title: 'Public employees’ service status', text: 'Evaluations, promotions, transfers and termination of employment in the State, municipalities and public bodies.' },
            { icon: 'users', title: 'Appointments and recruitment', text: 'Exclusion from a recruitment procedure, incorrect scoring or ranking, and failure to appoint.' },
            { icon: 'shield', title: 'Armed Forces and security services', text: 'Unfavourable evaluations, transfers, retirement, dismissal and permanent status of personnel.' },
            { icon: 'building', title: 'Planning and environment', text: 'Building permits, property designations, expropriations and environmental terms.' },
            { icon: 'file', title: 'Residence permits and citizenship', text: 'Refusal or withdrawal of a residence permit, refusal of naturalisation and return decisions.' },
            { icon: 'graduation', title: 'Education and qualifications', text: 'Recognition of foreign degrees, exclusion of candidates and acts of educational institutions.' },
        ],
    },
    deadlines: {
        title: 'Deadlines you cannot afford to miss',
        intro: 'In some cases the law requires an internal administrative appeal first. If it is not filed, the application for annulment is inadmissible.',
        head: ['Step', 'Deadline'],
        rows: [
            ['Application against an act', '60 days from the day after notification, publication (where required by law) or full knowledge of the act'],
            ['Application against a failure to act', '60 days once the failure is complete. Unless the law sets a specific period, that is after three months of silence'],
            ['Internal administrative appeal', 'As set by the specific law, in some cases only a few days'],
        ],
        note: 'Keep the proof of notification, because the calculation starts there. Specific laws may set different deadlines.',
    },
    court: {
        title: 'Which court has jurisdiction',
        paragraphs: [
            'The Council of State has general jurisdiction over annulment and hears, among others, applications against regulatory acts.',
            'Many categories of individual acts are assigned to the three-member Administrative Court of Appeal, for example the appointment and service status of employees of the State, municipalities and public bodies.',
            'Since 2024 and 2025, certain categories go to the three-member Administrative Court of First Instance, such as weapons legislation, sports legislation and, except for the highest ranks, the service status of Armed Forces personnel. Older information on jurisdiction may therefore be out of date.',
        ],
    },
    grounds: {
        title: 'Grounds for annulment',
        intro: 'The application must rest on a specific legal error. There are four grounds:',
        items: [
            { title: 'Lack of competence', text: 'The act was issued by a body without the power to issue it.' },
            { title: 'Breach of an essential procedural requirement', text: 'A key step was skipped, such as the prior hearing or a mandatory opinion.' },
            { title: 'Breach of law', text: 'The law was misapplied, or the reasoning is missing, inadequate or contradicted by the file.' },
            { title: 'Misuse of power', text: 'The act serves a purpose other than the one for which the power was granted.' },
        ],
    },
    steps: {
        title: 'How a case proceeds',
        items: [
            { title: 'Review of the act and deadlines', text: 'We examine the act, the notification date and whether an internal appeal is required.' },
            { title: 'Access to the file', text: 'The documents, opinions and minutes relied on by the administration are requested.' },
            { title: 'Internal appeal', text: 'Where provided for, it is filed on time with all arguments fully set out.' },
            { title: 'Application for annulment and suspension', text: 'The application is filed and, if serious harm is at risk, a separate application for suspension.' },
            { title: 'Hearing, judgment and compliance', text: 'After an annulment, the administration’s compliance is monitored.' },
        ],
    },
    suspension: {
        title: 'Suspension of enforcement',
        paragraphs: [
            'As a rule, filing the application does not by itself stop the act from being applied.',
            'A separate application can seek temporary suspension where immediate enforcement would cause irreparable harm or harm that is difficult to repair, or where the application for annulment is manifestly well founded. The court also weighs the public interest.',
        ],
    },
    documents: {
        title: 'What to bring to the first meeting',
        items: [
            'The act or decision concerning you',
            'Proof or date of notification',
            'A copy of any request or appeal already filed, with its protocol number',
            'Replies from, and correspondence with, the authority',
            'Any document showing the harm to you or the administration’s error',
        ],
    },
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'What is the deadline for an application for annulment?', a: 'As a rule, 60 days from the day after notification or full knowledge of the act. If an internal appeal is provided for, it must be filed first, within its own deadline.' },
            { q: 'Which court is it filed with?', a: 'It depends on the type of act: the Council of State, the three-member Administrative Court of Appeal or the three-member Administrative Court of First Instance.' },
            { q: 'How does it differ from a substantive appeal?', a: 'In annulment proceedings the court reviews only whether the act is lawful. In a substantive appeal (prosfygi) it can also examine the merits and amend the act.' },
            { q: 'If the act is annulled, do I automatically get what I asked for?', a: 'Not necessarily. Annulment usually obliges the administration to decide again without the error the court found.' },
            { q: 'What if the authority does not answer my request?', a: 'If the law obliges it to act, silence is an unlawful failure to act, which can also be challenged by an application for annulment. Unless another period is set, the failure is complete after three months.' },
            { q: 'Can the judgment be appealed?', a: 'It depends on the category. For several disputes heard by the administrative courts the law excludes an appeal, with exceptions such as termination of public employment and recognition of foreign degrees. Where allowed, the appeal goes to the Council of State.' },
        ],
    },
    sources: {
        title: 'Legislation',
        items: [
            'Presidential Decree 18/1989, arts. 45, 46, 48 and 52',
            'Law 702/1977, arts. 1, 5 and 5A, as amended by Laws 5119/2024, 5172/2025 and 5197/2025',
        ],
    },
    disclaimer: 'This information is general and is not legal advice. Every case needs individual review, especially as regards deadlines.',
    cta: {
        title: 'Have you received an unlawful decision?',
        text: 'Send us the act and the date you were notified, so that we can check the deadlines first.',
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
        text: 'Le juge peut annuler une décision illégale de l’administration. Les délais sont toutefois courts, et certains se comptent en jours.\n\nCette page explique quels actes peuvent être contestés, devant quel tribunal et dans quel délai.',
    },
    updated: 'Dernière mise à jour : décembre 2026',
    updatedISO: '2026-12-24',
    intro: {
        title: 'Qu’est-ce que le recours en annulation ?',
        paragraphs: [
            'Le recours en annulation (aitisi akyrosis) demande au tribunal d’annuler un acte exécutoire illégal de l’administration grecque, ou son abstention d’agir alors que la loi l’y oblige.',
            'Le tribunal contrôle la légalité de l’acte. Il ne décide pas à la place de l’administration. Si l’acte est annulé, il cesse de produire effet rétroactivement ; l’administration doit s’y conformer et, si nécessaire, statuer à nouveau conformément au jugement.',
            'Les litiges de pleine juridiction, comme les affaires fiscales et les créances contre l’État, suivent une autre voie.',
        ],
    },
    cases: {
        title: 'Quels actes peuvent être contestés',
        subtitle: 'Les catégories courantes d’actes donnant lieu à un recours en annulation.',
        items: [
            { icon: 'briefcase', title: 'Situation des agents publics', text: 'Évaluations, promotions, mutations et fin de fonctions dans l’État, les communes et les organismes publics.' },
            { icon: 'users', title: 'Nominations et recrutements', text: 'Exclusion d’une procédure de recrutement, notation ou classement erronés et absence de nomination.' },
            { icon: 'shield', title: 'Forces armées et forces de sécurité', text: 'Évaluations défavorables, mutations, mise à la retraite, radiation et titularisation du personnel.' },
            { icon: 'building', title: 'Urbanisme et environnement', text: 'Permis de construire, classements de biens, expropriations et prescriptions environnementales.' },
            { icon: 'file', title: 'Titres de séjour et nationalité', text: 'Refus ou retrait d’un titre de séjour, refus de naturalisation et décisions de retour.' },
            { icon: 'graduation', title: 'Éducation et diplômes', text: 'Reconnaissance de diplômes étrangers, exclusion de candidats et actes des établissements d’enseignement.' },
        ],
    },
    deadlines: {
        title: 'Les délais à ne pas manquer',
        intro: 'Dans certaines affaires, la loi impose d’abord un recours administratif préalable. S’il n’est pas exercé, le recours en annulation est irrecevable.',
        head: ['Démarche', 'Délai'],
        rows: [
            ['Recours contre un acte', '60 jours à compter du lendemain de la notification, de la publication (lorsque la loi l’impose) ou de la pleine connaissance de l’acte'],
            ['Recours contre une abstention', '60 jours une fois l’abstention constituée. Sauf délai spécial prévu par la loi, elle l’est après trois mois de silence'],
            ['Recours administratif préalable', 'Selon la loi applicable, parfois quelques jours seulement'],
        ],
        note: 'Conservez la preuve de notification : c’est le point de départ du calcul. Des lois spéciales peuvent fixer d’autres délais.',
    },
    court: {
        title: 'Quel est le tribunal compétent ?',
        paragraphs: [
            'Le Conseil d’État dispose de la compétence générale en matière d’annulation et connaît notamment des recours contre les actes réglementaires.',
            'De nombreuses catégories d’actes individuels relèvent de la cour administrative d’appel à trois juges, par exemple la nomination et la situation des agents de l’État, des communes et des organismes publics.',
            'Depuis 2024 et 2025, certaines catégories relèvent du tribunal administratif de première instance à trois juges, comme la législation sur les armes, la législation sportive et, sauf pour les rangs les plus élevés, la situation du personnel des forces armées. Les informations plus anciennes sur la compétence peuvent donc ne plus être à jour.',
        ],
    },
    grounds: {
        title: 'Les moyens d’annulation',
        intro: 'Le recours doit reposer sur une erreur de droit précise. Il existe quatre moyens :',
        items: [
            { title: 'Incompétence', text: 'L’acte émane d’un organe qui n’avait pas le pouvoir de le prendre.' },
            { title: 'Vice de forme substantiel', text: 'Une étape essentielle a été omise, comme l’audition préalable ou un avis obligatoire.' },
            { title: 'Violation de la loi', text: 'La loi a été mal appliquée, ou la motivation est absente, insuffisante ou contredite par le dossier.' },
            { title: 'Détournement de pouvoir', text: 'L’acte poursuit un but autre que celui pour lequel le pouvoir a été conféré.' },
        ],
    },
    steps: {
        title: 'Le déroulement d’une affaire',
        items: [
            { title: 'Examen de l’acte et des délais', text: 'Nous examinons l’acte, la date de notification et la nécessité d’un recours préalable.' },
            { title: 'Accès au dossier', text: 'Les documents, avis et procès-verbaux retenus par l’administration sont demandés.' },
            { title: 'Recours préalable', text: 'Lorsqu’il est prévu, il est exercé dans le délai avec l’ensemble des arguments.' },
            { title: 'Recours en annulation et sursis', text: 'Le recours est déposé et, en cas de risque de préjudice grave, une demande distincte de sursis.' },
            { title: 'Audience, jugement et exécution', text: 'Après l’annulation, le respect du jugement par l’administration est suivi.' },
        ],
    },
    suspension: {
        title: 'Le sursis à exécution',
        paragraphs: [
            'En principe, le dépôt du recours ne suspend pas à lui seul l’application de l’acte.',
            'Une demande distincte permet de solliciter la suspension provisoire lorsque l’exécution immédiate causerait un préjudice irréparable ou difficilement réparable, ou lorsque le recours est manifestement fondé. Le tribunal met aussi en balance l’intérêt public.',
        ],
    },
    documents: {
        title: 'Que préparer pour le premier rendez-vous',
        items: [
            'L’acte ou la décision qui vous concerne',
            'La preuve ou la date de notification',
            'La copie de toute demande ou recours déjà déposé, avec son numéro d’enregistrement',
            'Les réponses de l’administration et la correspondance échangée',
            'Tout document montrant votre préjudice ou l’erreur de l’administration',
        ],
    },
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Quel est le délai du recours en annulation ?', a: 'En principe, 60 jours à compter du lendemain de la notification ou de la pleine connaissance de l’acte. Si un recours préalable est prévu, il doit d’abord être exercé dans son propre délai.' },
            { q: 'Devant quel tribunal ?', a: 'Cela dépend de l’acte : le Conseil d’État, la cour administrative d’appel à trois juges ou le tribunal administratif de première instance à trois juges.' },
            { q: 'Quelle différence avec le recours de pleine juridiction ?', a: 'Dans le recours en annulation, le tribunal contrôle uniquement la légalité de l’acte. Dans le recours de pleine juridiction (prosfygi), il peut aussi examiner le fond et modifier l’acte.' },
            { q: 'Si l’acte est annulé, ai-je automatiquement gain de cause sur ma demande ?', a: 'Pas nécessairement. L’annulation oblige en général l’administration à statuer à nouveau sans l’erreur constatée par le tribunal.' },
            { q: 'Que faire si l’administration ne répond pas ?', a: 'Si la loi l’oblige à agir, son silence constitue une abstention illégale, elle aussi susceptible d’un recours en annulation. Sauf autre délai, l’abstention est constituée après trois mois.' },
            { q: 'Le jugement est-il susceptible d’appel ?', a: 'Cela dépend de la catégorie. Pour plusieurs litiges jugés par les tribunaux administratifs, la loi exclut l’appel, sauf exceptions comme la fin de fonctions d’un agent public et la reconnaissance de diplômes étrangers. Lorsqu’il est ouvert, l’appel est porté devant le Conseil d’État.' },
        ],
    },
    sources: {
        title: 'Législation',
        items: [
            'Décret présidentiel 18/1989, art. 45, 46, 48 et 52',
            'Loi 702/1977, art. 1, 5 et 5A, modifiés par les lois 5119/2024, 5172/2025 et 5197/2025',
        ],
    },
    disclaimer: 'Ces informations sont générales et ne constituent pas un conseil juridique. Chaque dossier nécessite un examen individuel, notamment quant aux délais.',
    cta: {
        title: 'Vous avez reçu une décision illégale ?',
        text: 'Envoyez-nous l’acte et la date de notification, afin que nous vérifiions d’abord les délais.',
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
