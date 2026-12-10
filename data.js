// Mayfair Tower, Business Bay, Dubai.
// REAL: sales, listings, rents and agent deal counts were copied from public Property Finder pages on 9 and 10 December 2026.
// MOCKED: anything marked mock: true, plus the outlook, response rates and permit checks. See README.md.

window.PF_DATA = {
  about: {
    buildingAge: 15, floors: 18, renewalRate: 36.59, longStay: 98.6, pfYield: 8.2,
    buildingRating: 4.0, residentRating: 4.2, // PF Mayfair Tower sale page, 10 Dec 2026
    areaRating: 4.0, areaTags: ["Luxurious", "Residential & Commercial Skyscrapers"],
    areaScores: [["Connectivity & traffic", 4.0], ["Peaceful & quiet", 4.0], ["Parks nearby", 4.2], ["Family friendly", 4.2], ["Maintenance", 4.2], ["Parking", 3.7], ["Amenities", 4.0]]
  },
  building: {
    name: "Mayfair Tower",
    area: "Business Bay, Dubai",
    serviceChargePerSqft: 16, // AED a year, Bayut TruEstimate report, 10 Dec 2026
    guide: "A residential tower in Business Bay, with canal and lake views from many units. Every home sold this year was a 1 bed of about 570 to 810 sq ft. Recorded activity this year: 7 sales and 5 rental contracts, so prices here move on few deals."
  },

  // REAL: PF Transactions, Mayfair Tower, sold, last year (viewed 10 Dec 2026)
  sales: [
    { date: "2026-10-19", price: 1000000, sqft: 807, beds: 1, tenanted: true },
    { date: "2026-08-19", price: 1100000, sqft: 807, beds: 1, tenanted: true },
    { date: "2026-07-20", price: 810000, sqft: 569, beds: 1, tenanted: false },
    { date: "2026-05-06", price: 875000, sqft: 627, beds: 1, tenanted: false },
    { date: "2026-02-05", price: 930000, sqft: 576, beds: 1, tenanted: false },
    { date: "2026-01-18", price: 1100000, sqft: 574, beds: 1, tenanted: false },
    { date: "2026-01-08", price: 1000000, sqft: 619, beds: 1, tenanted: false }
  ],

  // REAL: 1 bed rental contracts shown on a Mayfair Tower listing, 9 Dec 2026 (all about 624 sq ft)
  rents: [
    { date: "2026-06", rent: 75000 },
    { date: "2026-06", rent: 70000 },
    { date: "2026-07", rent: 60000 },
    { date: "2026-09", rent: 60000 },
    { date: "2026-09", rent: 58000 }
  ],

  // REAL: price, size, title tags and badges from PF sale listings for Mayfair Tower, 10 Dec 2026.
  // Agent names are shortened to initials. Listing ids, days on market and permit checks are mocked.
  listings: [
    { id: "L1", price: 899000, sqft: 574, title: "Vacant 1 bed with lake view", tags: ["Vacant", "Lake view"], verified: true, superAgent: "MK", listedDays: 9 },
    { id: "L2", price: 950000, sqft: 569, title: "Fully furnished, water view, mid floor", tags: ["Furnished", "Water view", "Mid floor"], verified: true, superAgent: null, listedDays: 60 },
    { id: "L3", price: 899999, sqft: 573, title: "Canal view, high floor, vacant on transfer", tags: ["Canal view", "High floor", "Vacant"], verified: true, superAgent: "AS", listedDays: 2 },
    { id: "L4", price: 1125000, sqft: 569, title: "Vacant, fully upgraded and furnished", tags: ["Upgraded", "Furnished", "Vacant"], verified: true, superAgent: "KM", listedDays: 6 },
    { id: "L5", price: 1180000, sqft: 576, title: "Canal view, fully furnished, upgraded", tags: ["Canal view", "Furnished", "Upgraded"], verified: true, superAgent: "LS", listedDays: 60 },
    { id: "L6", price: 800000, sqft: 574, title: "Vacant soon, motivated seller", tags: ["Vacant soon"], verified: true, superAgent: "MN", listedDays: 2, photoReused: true },
    { id: "L7", price: 1200000, sqft: 807, title: "Canal front, balcony, vacant", tags: ["Canal view", "Balcony", "Vacant"], verified: true, superAgent: "MJ", listedDays: 19 },
    { id: "L8", price: 989999, sqft: 627, title: "Refurbished, 2 parking, full canal view", tags: ["Upgraded", "Canal view", "2 parking"], verified: true, superAgent: null, listedDays: 30 }
  ],

  // REAL: "Top SuperAgents in Mayfair Tower" on PF, 10 Dec 2026 (initials only). Response times are mocked.
  agents: [
    { initials: "AS", closedDeals: 21, languages: "English, Urdu", replyMins: 12 },
    { initials: "MJ", closedDeals: 14, languages: "English, Arabic", replyMins: 25 },
    { initials: "KM", closedDeals: 10, languages: "English, Kurdish", replyMins: 18 },
    { initials: "SS", closedDeals: 8, languages: "English, Hindi", replyMins: 40 }
  ],

  mortgage: {
    rate: 3.99,        // FAB fixed rate with salary transfer, 2026
    fixedYears: 3,
    years: 25,
    downPct: 20,       // expat minimum for homes under AED 5M
    dldFeePct: 4,
    agentPct: 2,
    trustee: 4200
  },

  // Rental listings. R1 is REAL (PF listing seen 9 Dec 2026); R2 and R3 are MOCKED so the rent search has more than one result.
  rentals: [
    { id: "R1", rent: 65000, sqft: 624, title: "Unfurnished 1 bed, mid floor", tags: ["Unfurnished", "Mid floor"], verified: true, superAgent: "AV", listedDays: 7, rentIn12: 5715 },
    { id: "R2", rent: 62000, sqft: 576, title: "Vacant 1 bed with canal view", tags: ["Canal view", "Vacant"], verified: true, superAgent: "AS", listedDays: 3, mock: true },
    { id: "R3", rent: 78000, sqft: 807, title: "Furnished 1 bed with balcony", tags: ["Furnished", "Balcony"], verified: false, superAgent: null, listedDays: 21, mock: true }
  ],

  // MOCKED: unit numbers, matched to real sizes from the sales
  units: [
    { no: "402", sqft: 569 }, { no: "708", sqft: 574 }, { no: "1106", sqft: 576 },
    { no: "1209", sqft: 619 }, { no: "1503", sqft: 627 }, { no: "1002", sqft: 807 }
  ],

  // MOCKED: the owner used in My home
  myHome: {
    sqft: 576,
    boughtFor: 880000,
    boughtOn: "2026-02-05",
    fixedRateEnds: "2029-02-05"
  }
};
