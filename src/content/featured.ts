// Copy for the home page carousel of featured practices that has no other
// home: the civil law slide (its title comes from the Areas messages; its text
// is written here so it does not repeat the Areas card above it) and the labels
// of the carousel controls.
//
// The civil law points repeat the three fields named in the Areas card text.
//
// `practiceBtn` holds the button label of each practice page slide, by path.
// Each label names its page, so that no two links share the same text.
import type { IconName } from '@/components/Icon/Icon'
import { CADASTRE_PATH, EU_LAW_PATH } from '@/lib/routes'

export type FeaturedContent = {
    label: string
    pause: string
    play: string
    civil: { eyebrow: string; text: string; points: { icon: IconName; label: string }[]; btn: string }
    practiceBtn: { [path: string]: string }
}

const CONTENT: { [locale: string]: FeaturedContent } = {
    gr: {
        label: 'Τομείς δικαίου',
        pause: 'Παύση αυτόματης εναλλαγής',
        play: 'Συνέχιση αυτόματης εναλλαγής',
        civil: {
            eyebrow: 'Ιδιωτικές διαφορές',
            text: 'Από μια οικογενειακή υπόθεση έως μια διαφορά για σύμβαση ή ακίνητο, σας συμβουλεύουμε και σας εκπροσωπούμε στο δικαστήριο.',
            points: [
                { icon: 'users', label: 'Οικογενειακό δίκαιο' },
                { icon: 'file', label: 'Ενοχικό δίκαιο' },
                { icon: 'building', label: 'Εμπράγματο δίκαιο' },
            ],
            btn: 'Περισσότερα για το αστικό δίκαιο',
        },
        practiceBtn: {
            [CADASTRE_PATH]: 'Περισσότερα για το δίκαιο κτηματολογίου',
            [EU_LAW_PATH]: 'Περισσότερα για το ευρωπαϊκό δίκαιο',
        },
    },
    en: {
        label: 'Areas of law',
        pause: 'Pause automatic rotation',
        play: 'Resume automatic rotation',
        civil: {
            eyebrow: 'Private disputes',
            text: 'From a family matter to a dispute over a contract or a property, we advise you and represent you in court.',
            points: [
                { icon: 'users', label: 'Family law' },
                { icon: 'file', label: 'Contract law' },
                { icon: 'building', label: 'Property law' },
            ],
            btn: 'More on civil law',
        },
        practiceBtn: {
            [CADASTRE_PATH]: 'More on cadastre law',
            [EU_LAW_PATH]: 'More on European law',
        },
    },
    fr: {
        label: 'Domaines du droit',
        pause: 'Suspendre le défilement automatique',
        play: 'Reprendre le défilement automatique',
        civil: {
            eyebrow: 'Litiges privés',
            text: 'D’une affaire familiale à un litige portant sur un contrat ou un bien, nous vous conseillons et vous représentons en justice.',
            points: [
                { icon: 'users', label: 'Droit de la famille' },
                { icon: 'file', label: 'Droit des obligations' },
                { icon: 'building', label: 'Droit des biens' },
            ],
            btn: 'En savoir plus sur le droit civil',
        },
        practiceBtn: {
            [CADASTRE_PATH]: 'En savoir plus sur le droit du cadastre',
            [EU_LAW_PATH]: 'En savoir plus sur le droit européen',
        },
    },
}

export function getFeaturedContent(locale: string): FeaturedContent {
    return CONTENT[locale] ?? CONTENT.en
}
