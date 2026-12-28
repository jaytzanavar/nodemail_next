// Single source of truth for the firm's locale-independent contact data
export const FIRM_NAME = 'Damouli Stefanopoulou Antonopoulou & Associates'
// The name the firm is listed under on Google Maps
export const FIRM_NAME_GREEK = 'Δικηγορική Εταιρεία Δαμουλή Στεφανοπούλου Αντωνοπούλου και Συνεργάτες'
// The firm's lawyers, published in the structured data so that a search for a
// lawyer's name can lead to the firm. `name` is the name the lawyer is known
// by; `otherNames` are the formal name and the Greek spellings. `slug` is only
// used to build an identifier and must be unique.
export const FIRM_LAWYERS: { slug: string, name: string, otherNames: string[] }[] = [
    {
        slug: 'teta-damouli',
        name: 'Teta Damouli',
        otherNames: ['Panagiota Damouli', 'Τέτα Δαμουλή', 'Παναγιώτα Δαμουλή']
    }
]
// Pin position of the office, taken from the Google Maps listing below
export const FIRM_GEO = { latitude: 37.9922827, longitude: 23.7624542 }
// Monday to Friday, as shown in the footer
export const FIRM_HOURS = { opens: '09:00', closes: '19:00' }
export const FIRM_EMAIL= 'info@damoulilawfirm.com'
export const FIRM_PHONE = '+30 210 6930376'
export const FIRM_PHONE_HREF = 'tel:+302106930376'
export const FIRM_MAPS_URL = 'https://www.google.com/maps/place/%CE%94%CE%B9%CE%BA%CE%B7%CE%B3%CE%BF%CF%81%CE%B9%CE%BA%CE%AE+%CE%95%CF%84%CE%B1%CE%B9%CF%81%CE%B5%CE%AF%CE%B1+%CE%94%CE%B1%CE%BC%CE%BF%CF%85%CE%BB%CE%AE+%CE%A3%CF%84%CE%B5%CF%86%CE%B1%CE%BD%CE%BF%CF%80%CE%BF%CF%8D%CE%BB%CE%BF%CF%85+%CE%91%CE%BD%CF%84%CF%89%CE%BD%CE%BF%CF%80%CE%BF%CF%8D%CE%BB%CE%BF%CF%85+%CE%BA%CE%B1%CE%B9+%CE%A3%CF%85%CE%BD%CE%B5%CF%81%CE%B3%CE%AC%CF%84%CE%B5%CF%82/@37.9922869,23.7598793,17z/data=!3m1!4b1!4m6!3m5!1s0x14a1a2a9e8e91a5b:0xd3567c995783841e!8m2!3d37.9922827!4d23.7624542!16s%2Fg%2F11bzsgp_ht?entry=ttu'
