// Slugs of the pages listed under "Advisory" in the header. They live here so
// client components can link to them without bundling the pages' copy.
export const ANNULMENT_PATH = 'akyrotikes-ypotheseis'
export const EU_LAW_PATH = 'evropaiko-dikaio'
export const CADASTRE_PATH = 'dikaio-ktimatologiou'

// Detail pages of the practice-area cards, one level under /advisory
// (src/app/[locale]/advisory/[area]). Their copy is in src/content/areas.ts.
export const ADVISORY_PATH = 'advisory'
export const CIVIL_PATH = `${ADVISORY_PATH}/astiko-dikaio`
export const CONTRACT_PATH = `${ADVISORY_PATH}/dikaio-symvaseon`
export const EMPLOYMENT_PATH = `${ADVISORY_PATH}/ergatiko-dikaio`
export const CORPORATE_PATH = `${ADVISORY_PATH}/etairikes-synallages`
export const AREA_PATHS = [CIVIL_PATH, CONTRACT_PATH, EMPLOYMENT_PATH, CORPORATE_PATH]
