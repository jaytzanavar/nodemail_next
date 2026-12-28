import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { ADVISORY_PATH, AREA_PATHS } from '@/lib/routes';

// A list of all locales that are supported
const locales = ['en', 'gr', 'fr'];

// Country → locale: Greece gets Greek, France and Switzerland get French,
// everywhere else (including the rest of Europe) gets English.
const COUNTRY_LOCALES: { [country: string]: string } = {
    GR: 'gr',
    FR: 'fr',
    CH: 'fr'
};

// Slugs that exist under /[locale]/advisory/
const AREA_SLUGS = AREA_PATHS.map((path) => path.slice(ADVISORY_PATH.length + 1));
const AREA_URL = new RegExp(`^/(?:${locales.join('|')})/${ADVISORY_PATH}/([^/]+)/?$`);

function detectLocale(request: NextRequest): string {
    // A locale the user explicitly picked earlier wins over geolocation
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
    if (cookieLocale && locales.includes(cookieLocale)) {
        return cookieLocale;
    }

    const country = (
        request.geo?.country ??
        request.headers.get('x-vercel-ip-country') ??
        ''
    ).toUpperCase();

    return COUNTRY_LOCALES[country] ?? 'en';
}

export default function middleware(request: NextRequest) {
    // An unknown practice area is sent to the catch-all route, which answers
    // with a 404 status. Left to the page, notFound() would run after
    // loading.tsx has started the response, and the status would stay 200.
    const area = request.nextUrl.pathname.match(AREA_URL)?.[1];
    if (area && !AREA_SLUGS.includes(area)) {
        return NextResponse.rewrite(new URL('/not-found/practice-area', request.url));
    }

    return createMiddleware({
        locales,

        // Used when no locale matches
        defaultLocale: detectLocale(request),

        // The locale comes from the URL prefix, the saved cookie or
        // geolocation — never from the browser's Accept-Language header
        localeDetection: false,

        // next-intl would emit hreflang="gr" in a Link header, which is not a
        // valid language code. The pages set their own hreflang tags instead
        // (see src/lib/seo.ts), mapping /gr to "el".
        alternateLinks: false
    })(request);
}

export const config = {
    // Match only internationalized pathnames
    matcher: ['/', '/(gr|en|fr)/:path*']
};
