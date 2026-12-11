// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "drycor-restore",
  displayName: "DRYCOR RESTORE",
  shortName: "DRYCOR RESTORE",
  legalName: "DRYCOR RESTORE",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "DRYCOR RESTORE TAMPA - 24/7 Emergency Plumbing, Water Damage and Mold Remediation",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "DRYCOR RESTORE TAMPA - 24/7 Emergency Plumbing, Water Damage and Mold Remediation",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "drycor.com",
  canonicalUrl: "https://drycor.com",
  phone: "(813) 829-1091",
  phoneRaw: "+18138291091",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(877) 369-9074",
  trackingPhoneRaw: "+18773699074",
  email: "team@drycor.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2005",
  primaryCity: "Thonotosassa",
  primaryState: "FL",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Tampa Bay",
  serviceRegionDetail: "Brandon, Seffner, Valrico, Plant City, Riverview, Wesley Chapel, Lutz, Zephyrhills",
  // Marketing area for coverage copy (Robert 2026-10-09: "Thonotosassa is
  // mentioned many many times on the website"). Lead with the metro; the
  // home city stays in the address/NAP, map, schema and home-city pages.
  marketArea: "Tampa Bay",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Thonotosassa",
  addressState: "FL",
  streetAddress: "10798 Florence Ave",
  postalCode: "33592",
  lat: "28.0655281",
  lng: "-82.294789",
  placeId: "ChIJ--4aNxtJuIURz7eqWifJBM4",
  googleCid: "14845211442582042575",
  imagesBase: "https://images.drycor.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-SQCWPCFK2C",
  clarityProjectId: "zlbinm37de",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["CBC1253966"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.myfloridalicense.com/wl11.asp",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm", "IICRC WRT (Water)", "EPA Lead-Safe Certified", "OSHA Trained", "NAERMC-(Mold)"] as string[],
  trustBadges: ["IICRC Certified Firm", "Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipOWISdyD6t5ggRa2Sx1-0oAV7bSeAGlJ-E8kZts.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipO_1jTOKYccg1aIuAlxT8eIyLw8sovAzxu5wlRR.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipMeOl13jiu2pQiP2OqMBV8tunZ7j0FZVoB54c-D.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipMaQq8nY1jRKD8BBrKGGL9d7SCvW0xRbs1y_6Fq.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipMRPwkLTQDqcD4bgzsLQ9J1Z7pNN-1U6xnUFCOk.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipNkPRH-guLVCxM1_i_0bsQiFPudz7ZB_DjBLhhh.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipOHfqB_yzBMNQTaIaB7-zlsAnoqg5UzyMkIILEZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipPNHvKic0EANRHojLPg9jR2FKtaExcefjW5GY-9.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipNafuH0BRs4LJH5KNOxIBiW4cg7Zo-nHKycD3So.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipOfGTit1uIrTLKs-FPKYo9NU7IlwR4hDWmiSzX0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipPBH5Y3IORpVIZBqv4JLLclOEnlLsDMW1jPuool.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipP8jxsmPhQYzBFF-wfcjdQkFkXkVYCRYyWR_YSQ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipP3gNjqaAS0QzDeNavp9DgVChSWoukNZcv1pZU1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/1788554175857-Box_Truck_Isuzu.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1792406875_1788554028652-Masonry.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1793051154_1788554010857-Heavy_Duty_Drying.JPG", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1796059556_1788553994977-Drying_Equipment_Air_Tunnel_COMM.JPG", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/1788553986711-Cleaning.png", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1794259213_1788553951803-Drycor_Van.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1794436455_1788553914559-DEHUMIDIFICATION.png", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1795623270_1788553890436-Kitchen_Fire.png", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/r1792094069_1788553875268-BOXTRUCK.png", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipPwXEmhfvbsEsAtaJxSaXZ-ZjHO76dY-JrR5ov_.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788205391336/job-photos/posted/gbp-AF1QipMo7WNPAtwkPlEBrTw5ILZioaB-GZFLRDmnbnhI.jpg"] as string[],
  sameAsUrls: ["https://www.linkedin.com/company/drycor-restore/", "https://maps.google.com/maps?cid=14845211442582042575", "https://www.yelp.com/biz/drycor-restore-thonotosassa-2", "https://homeguide.com/fl/tampa/water-damage-restoration/drycor-restore-B7Lx1MPyy"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "CBC1253966", "state": "FL", "url": "https://www.myfloridalicense.com/wl11.asp", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "EPA Lead-Safe Certified", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}, {"name": "NAERMC-(Mold)", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in FL (#CBC1253966)"}, {"text": "IICRC-certified technicians (WRT)"}, {"text": "IICRC Certified Firm"}, {"text": "EPA Lead-Safe Certified"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "64",
  // Robert 2026-09-28: "hide the review count, keep the 5.0 rating and stars"
  // (client pin no-review-count-home). HomeProof + the homepage FAQ obey it.
  hideReviewCount: true as boolean,
  gbpReviews: [
    { author: "Jennifer", rating: 5, text: "We recommend this Central Florida water restoration service to anyone who has weathered the storm. Being Floridians, we like to think our home ready to endure anything mother nature could throw at us. Unfortunately, all the prep work and planning did not suffice to the rising tide during the last…", when: "December 2026" },
    { author: "Tiger", rating: 5, text: "I had the pleasure of meeting Charles when our home experienced water damage. He was incredibly informative about what to expect and made sure we were taken care of throughout the process. He even knew who our insurance agent was, which gave us peace of mind and helped everything move along…", when: "December 2026" },
    { author: "Adrian", rating: 5, text: "Absolutely fantastic service. Of course the star of it all was Thea. Who I would like to personally thank for her dedication and astute mindfulness to spot the angles we missed. Five Stars, haha it should be Ten Stars. Everyone will know that this company is worth every dime spent.", when: "December 2026" },
    { author: "Sketchbook", rating: 5, text: "Charles is dependable and trustworthy. I've done business with him for several years he is always a pleasure.", when: "December 2026" },
    { author: "Donald", rating: 5, text: "After the fire i expected a long drawn out process . The smoke and black soot damage was pretty bad. However, my wife found DryCor Restore who specializes in fire and smoke remediation. Robert responded right away; so I was already satisfied because of the quick response; but that was only the…", when: "December 2026" },
    { author: "Lynn", rating: 5, text: "Working with DryCor Restore for my fire and smoke remediation has been a true blessing. I was absolutely overwhelmed when I saw the damage caused by the fire and the awful smell and black soot that remained after the fire was out. The management of DryCor Restore responded to my original plea for…", when: "December 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services across Tampa Bay, FL.",
  // Rob 2026-09-15: replaces "we work with all insurance carriers" (no carrier logos/names)
  insuranceTrustLine: "Managed Repair Preferred Vendor for 34 Insurance Carriers in the State of Florida",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  // Client direction (Robert, 2026-10-12 email): "Remove panhandle pages and banner."
  // No site-wide announcement bar.
  announcementText: "",
  hideAnnouncement: true,
  homeAboutBlurb: "DRYCOR RESTORE serves the Tampa Bay area from our Thonotosassa office with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
