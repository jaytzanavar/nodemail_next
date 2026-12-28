import { NextResponse } from 'next/server';
import { fileExists, readFile, routeStringToPathName, writeFile } from '../../../../lib/file-utils';



export async function GET() {

    // Google hands out at most five reviews per call. Asking for both orders
    // (most relevant, newest) gives up to ten distinct ones.
    const reqString = `https://maps.googleapis.com/maps/api/place/details/json?&place_id=ChIJWxrp6KmioRQRHoSDV5l8VtM&fields=name,user_ratings_total,reviews,rating,formatted_phone_number&reviews_no_translations=true&language=el,en&key=${process.env.NEXT_PUBLIC_GOOGLE_KEY}`;
    const pathName = routeStringToPathName(reqString)

    const fetchDetails = async (sort: 'most_relevant' | 'newest') => {
        const res = await fetch(`${reqString}&reviews_sort=${sort}`, {
            headers: {
                "Content-Type": "application/json"
            }
        })
        const { result } = await res.json()
        return result && result['reviews'] ? result : null
    }

    // One entry per author; earlier lists win, so a fresh copy replaces a cached one
    const mergeReviews = (...lists: any[][]) => {
        const byAuthor = new Map<string, any>()
        for (const review of lists.flat()) {
            const key = review?.author_url
            if (key && !byAuthor.has(key)) byAuthor.set(key, review)
        }
        return Array.from(byAuthor.values())
    }

    const fetchFreshReviews = async (cached: any) => {
        const [relevant, newest] = await Promise.all([
            fetchDetails('most_relevant').catch(() => null),
            fetchDetails('newest').catch(() => null),
        ])
        // Google returns no `result` on bad/missing API key — treat as failure
        // so we never overwrite a good cache with empty data.
        const result = relevant ?? newest
        if (!result) return null
        // Reviews seen in earlier months are kept, so the list grows over time
        const reviews = mergeReviews(relevant?.reviews ?? [], newest?.reviews ?? [], cached?.reviews ?? [])
        const merged = { ...result, reviews }
        try {
            await writeFile(pathName, merged, new Date().getMonth())
        } catch {
            // Read-only disk (serverless): serve the fresh answer without caching it
        }
        return { rating: merged['rating'], user_ratings_total: merged['user_ratings_total'], reviews }
    }

    try {
        const cached = fileExists(pathName) ? await readFile(pathName) as any : null
        const cacheIsValid = cached && cached['reviews']

        if (cacheIsValid && cached['date'] === new Date().getMonth()) {
            return NextResponse.json({ rating: cached['rating'], user_ratings_total: cached['user_ratings_total'], reviews: cached['reviews'] })
        }

        const fresh = await fetchFreshReviews(cached).catch(() => null)
        if (fresh) {
            return NextResponse.json(fresh)
        }

        // Refresh failed — serve stale cache rather than nothing.
        if (cacheIsValid) {
            return NextResponse.json({ rating: cached['rating'], user_ratings_total: cached['user_ratings_total'], reviews: cached['reviews'] })
        }

        return NextResponse.json({ error: `Fail to retreive ` }, { status: 400 })
    }
    catch (error) {
        return NextResponse.json({ error: `Fail to retreive ` }, { status: 400 })
    }
}
