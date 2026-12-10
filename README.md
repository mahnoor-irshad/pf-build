# PropWorth Confidence: a Property Finder prototype

A clickable mobile prototype for one building, Mayfair Tower in Business Bay, Dubai, built on public data. It shows how PropWorth could become the place a buyer checks a price, an agent and a mortgage during a resale purchase, and stay useful after the keys.

This is a prototype made for a hiring exercise. It is not an official Property Finder product.

**A note on PropWorth today:** I could not find PropWorth in the Property Finder app, on propertyfinder.ae, or on the Mayfair Tower building and listing pages on 10 December 2026. I checked from outside the UAE, both with and without a VPN, so it may be limited by location or sign in. Everything about its current flow is my assumption, based on the brief's description: search a building, pick a unit, see today's estimate, a range and a future estimate.

- **Live (open on a phone):** https://mahnoor-irshad.github.io/pf-build/
- **One pager:** [ONE-PAGER.md](ONE-PAGER.md)
- **Full pack (discovery doc, research workbook, AI log):** Google Drive link shared with the submission

## How to run

Open the live link on a phone. To run it locally, clone the repo and open `index.html` in a browser. There is no build step and no server is needed: the data sits in `data.js` and the photos in `img/`.

## What to try

**The three main flows (about two minutes)**

1. **Buyer, starting on search results:** tap the price check on a card ("Why ›"), scroll to the PropWorth AI card, then open the AED 1,180,000 listing. It is 27% above similar sales: tap an Estimate, Listing or Agent score, see the fairly priced alternatives, then "See the full valuation for this unit".
2. **Owner, starting from PropWorth:** on the AI card tap "Value a unit here", pick Unit 1106, and read the report. At "Own unit 1106?" tap "Claim this home", upload the deed, verify, and open My home.
3. **Renter, from the first screen:** switch Buy to Rent. Try "Is a rent fair? Check a unit" and "Renewing? Check your increase".

**Where everything is**

| Feature | Where to find it |
|---|---|
| Price check against the PropWorth estimate, plus Listing and Agent checks | Every listing card: the price check ("Why ›") and the Listing and Agent chips; on the listing page, tap a score |
| PropWorth AI card | Search results, after the third listing |
| Fairly priced alternatives | Listing page of an overpriced home |
| Valuation report | "Value a unit here", or "See the full valuation" on a listing |
| Total cost to buy, rents and yield, what homes here have | Valuation report |
| SuperAgents in the building, AI overview of building and area | Valuation report |
| Search alert | "Create alert" banner on search results |
| Listing alert | "Alert me if this price drops" on a listing |
| Valuation alert (choose 1%, 2%, 5% or 10%) | "Follow this valuation" on the report |
| In-app alert and push notification | After creating an alert; push preview in Activity, Alerts |
| Saved reports | Activity, Valuations |
| Claim a home | Activity, My home, "Claim your home"; or "Own unit…? Claim this home" on a report |
| My home | Activity, My home, after claiming |
| Thinking of selling | Activity, Valuations, only after claiming a home |
| Seller view of the report, agents picked by rule | "See what it could sell for" from the selling prompt or My home |
| PropWorth rent check and renewal check, rent vs buy, Rent in 12 | Rent switch on search results |
| Rental listing page with fair rent check | Tap any rental card after switching to Rent |
| First time tips | Search results (2 steps), rent search (1 step) and the first listing you open (1 step) |

**Dubai only:** PropWorth here uses DLD sales and rental contracts, which cover Dubai. Other emirates would need their own land department data.

## What is real and what is mocked

**Real, from public pages viewed 9 and 10 December 2026**

| Data | Source |
|---|---|
| 7 sales in Mayfair Tower over the last year, with size, price and tenanted status | Property Finder Transactions |
| 5 rental contracts, June to September 2026 | Property Finder listing page |
| 8 sale listings: price, size, title tags, Verified and SuperAgent badges, photos | Property Finder search page for Mayfair Tower |
| 1 rental listing (AED 65,000, 624 sq ft, Rent in 12 at AED 5,715 a month), photo | Property Finder app |
| Top SuperAgents and their closed deals in the building (shown as initials) | Property Finder search page |
| Building age, floors, renewal rate, long stay share, building and area ratings, area scores and tags | Property Finder building and area pages |
| Service charge AED 16 per sq ft | Bayut TruEstimate report |
| Mortgage rate 3.99% fixed for 3 years | FAB |
| RERA rent increase bands | Property Finder help centre |
| Fee rates (DLD 4%, trustee, mortgage registration, valuation) | Public fee schedules |

**Mocked**

- The 12 month outlook (minus 3% to plus 4%).
- Agent response times, and agents outside the top four.
- Listing ids, days on market, permit checks, and the reused photo flag on one listing.
- Unit numbers, and the My home purchase (AED 880,000 in February 2026, fixed rate ending February 2029).
- Two of the three rentals; their photos reuse photos of other Mayfair Tower listings.
- Alert events: the listing price drop, the valuation alert, and the trigger for "Thinking of selling" (3 checks this month).
- Push notifications, email and WhatsApp delivery, Rent in 12 qualification, title deed upload, UAE Pass, PDF and share.
- The AI overview text, which I wrote from the real ratings to show the format.

**Calculations, all in `index.html`**

- Estimate = median price per sq ft of sales within 15% of the unit's size × the unit's size. Range = estimate ± 10%.
- Price confidence: High with 8 or more similar sales, Medium with 4 to 7, Low with 3 or fewer.
- Price check: more than 10% above the estimate shows "% above", more than 10% below shows "% below", otherwise "Fair price".
- Listing and agent confidence: 4 checks each, shown in the "Why" sheet.
- Rent vs buy: buying cost = mortgage interest + buying fees + service charge over 25 years; renting cost = rent × 25; monthly difference = (renting minus buying) ÷ 300.
- Every screen reads the same functions, so the numbers match everywhere.

## Designed but not built

- Full tower and area guides (the report has the AI overview instead).
- A real PDF report and share link.
- UAE Pass integration, which needs a trade licence check, a service provider agreement and an assessment through the UAE PASS developer portal.
- Event tracking for the KPIs in the one pager.

## Files

- `index.html`: the prototype, one file
- `data.js`: Mayfair Tower data, with real and mocked fields marked
- `img/`: listing photos from Property Finder's public pages
- `ONE-PAGER.md`: market, who it helps, metrics, data, the number and the test
