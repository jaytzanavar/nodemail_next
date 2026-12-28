import { readFile } from 'fs/promises'
import path from 'path'

export type GoogleReview = {
    author_name: string
    author_url: string
    profile_photo_url: string
    rating: number
    text: string
    // Unix seconds
    time?: number
}

export type GoogleReviews = {
    rating?: number
    // How many ratings the Google listing has in total
    total?: number
    reviews: GoogleReview[]
}

type Raw = { rating?: number, user_ratings_total?: number, reviews?: GoogleReview[] }

const toReviews = (raw: Raw | null): GoogleReviews | null =>
    raw?.reviews?.length
        ? { rating: raw.rating, total: raw.user_ratings_total, reviews: raw.reviews }
        : null

async function fromApi(): Promise<Raw | null> {
    if (!process.env.API_ENDPOINT) return null
    try {
        const res = await fetch(`${process.env.API_ENDPOINT}/api/google-info`, {
            next: { revalidate: 3600 },
        })
        return res.ok ? await res.json() : null
    } catch {
        return null
    }
}

// The copy /api/google-info keeps of Google's last answer
async function fromCacheFile(): Promise<Raw | null> {
    try {
        return JSON.parse(await readFile(path.join(process.cwd(), 'public', 'reviews.json'), 'utf8'))
    } catch {
        return null
    }
}

/** The firm's Google reviews: from the API route, or from its cached file when the route is unreachable. */
export async function getGoogleReviews(): Promise<GoogleReviews> {
    const api = toReviews(await fromApi())
    if (api?.total) return api
    const cached = toReviews(await fromCacheFile())
    if (api) return { ...api, total: cached?.total }
    return cached ?? { reviews: [] }
}
