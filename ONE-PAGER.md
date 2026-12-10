# PropWorth Confidence

**Problem:** a buyer who checks a value on Property Finder usually does it once, at the moment they are closest to a decision, and nothing turns that visit into a lead or a reason to return. **Answer:** make PropWorth the place a resale buyer checks the price, the agent and the mortgage, and keep the same unit as their home after the keys. Prototype: Mayfair Tower, Dubai, on public data.

**Why an owner opens PF every month:** to watch the home they own (its value, what sold or rented in the building, their mortgage) and to plan the next one (which homes are fairly priced, which agents close deals, what mortgage they can get). 57% of 2025 buyers were investors ([Betterhomes](https://www.bhomes.com/en/blog/market-reports/what-really-drove-dubais-property-market-in-2025)), and 36% of homeowners expect to buy again within 1 to 3 years ([Luxury Portfolio](https://www.luxuryportfolio.com/trends/real-estate/report-dubai-real-estate-shifting-towards-more-permanent-residents)).

*Caveats: I could not find PropWorth in the PF app, website or Mayfair Tower pages on 10 December 2026, from outside the UAE with and without a VPN, so its current flow is my assumption. Everything covers Dubai only, where DLD publishes sales and rents. The problem is still a hypothesis: we do not know whether people who check a value convert, where they drop off, or what they do last before leaving. I would validate that with PF's funnel data and talks with recent buyers before building.*

## The market

- **Who owns:** about 23% of residents ([GLMM](https://gulfmigration.grc.net/wp-content/uploads/2025/07/Magdalena-Karolak-GLMM-Policy-Brief-No.-23-2025-Final-2025-07-06.pdf)); about 71,000 resale deals in 2025 ([Betterhomes](https://www.bhomes.com/en/blog/market-reports/what-really-drove-dubais-property-market-in-2025)); 61% of ready homes bought with a mortgage ([Real Estate Club Dubai](https://realestateclubdubai.com/blog/market-analysis/dubai-cash-vs-mortgage-buyers-2026-transaction-split-data)).
- **What they deal with and pay:** a fair price (two near identical 1 beds in Mayfair Tower sold 36% apart in 2026), an agent they can trust, and 7% to 10% in purchase fees ([Real Estate Club Dubai](https://realestateclubdubai.com/blog/buying-guide/first-time-buyer-mistakes-in-dubai-10-costly-errors-to-avoid)); then the mortgage, DEWA and housing fee ([Bayut](https://bayut.com/mybayut/dubai-municipality-housing-fee)), and service charges (AED 16 per sq ft a year here).
- **Who they talk to:** agents, a bank or broker, the valuer, the developer and DLD until the keys; then the bank, DEWA, the owners' association and tenants. PF drops out after the keys.

## Who it helps

Renters are the bigger market (about 77% of residents rent), so the rent check carries most of the volume; I focus on buyers because the brief does.

| Who | Example |
|---|---|
| Buyer | Sara sees a 1 bed at AED 1.18M is 27% above five similar sales, finds fairly priced units in the tower, and calls a SuperAgent with 21 deals there. |
| Owner | Omar claims his unit, sees what sold or rented in his building and his fixed rate countdown, and refinances through Mortgage Finder. |
| Seller | Layla claimed her home and checked its value three times this month, so PF asks if she is selling and shows agents who sell in her building. |
| Renter | Ahmed pays AED 65K against a 60K average, so no increase is allowed at renewal; buying a similar unit would cost about AED 2,970 a month less. |

## Which metrics it moves

**North Star: CVR**, because a lead is what agents pay PF for and the clearest sign a buyer trusted what they saw.

| Metric | Why it matters | Moves? |
|---|---|---|
| **CVR** = sessions with a lead ÷ sessions that view a listing | What agents pay for | Yes, most |
| **Valuation to lead rate** = people with a lead within 30 days of a valuation ÷ people who checked a value | Shows PropWorth itself creates leads | Yes |
| **Returning users** = active this month and last month ÷ last month's users | A purchase takes about two months | Yes, through alerts and My home |
| **Mortgage Finder leads** a month | PF earns from them directly | Yes |
| **Traffic** (sessions) | Top of the funnel | Not a goal |
| **Guardrails:** agent complaints, alert opt outs, estimate error, "Was this helpful?" votes | Trust with agencies and buyers | Must not get worse |

Sizing, on assumptions to replace with PF data: 360,000 listing sessions a month at 2% CVR is 7,200 leads; if the 180,000 that see the fair price band move to 2.1% / 2.3% / 2.5%, that is 180 / 540 / 900 extra leads, and about 220 Mortgage Finder requests a month.

## What the data makes possible

- **Three separate scores, never merged into one number:** estimate confidence (how many similar sales, how recent, how far apart), listing trust (permit, Verified, vacancy against Ejari, reused photos) and agent trust (SuperAgent, response time, deals in the building), each explained by AI in one sentence.
- **What PF learns:** which unit someone is buying or owns, the price they think is fair, which signals make them act, and their stage, so PF knows when they are ready for an agent or a mortgage.
- **Never:** show who owns a unit, share owner details without consent, trigger cold calls, or let paid placement change a score.

## What ships first

Ordered by impact on CVR × confidence × ease; each phase moves on only if the last lifted CVR without hurting the guardrails.

1. **PropWorth where buyers and renters already are** (what the 1% test measures): the "Fair price / % above" check with Price, Listing and Agent scores on search results and listings, the PropWorth AI card, fairly priced alternatives, the first time tips, and the same checks on rent search with the PropWorth rent check. Uses data PF already shows; mostly design work.
2. **More in the existing PropWorth report, and alerts:** PropWorth already shows today's estimate, a range and a future estimate (rebuilt in the prototype, since I could not open it). I would add the sales behind it, total cost, rents and yield, similar homes, SuperAgents and Mortgage Finder; search, listing and valuation alerts; and the Rent vs buy card for renters.
3. **Owners after the keys:** claim a home, My home, the selling prompt and the AI building overview. Needs UAE Pass and title deed checks against DLD.

## The 1% test (A/B test)

**The one number is CVR.** The owners here are buyers on their way to owning, so the test is 1% of buy users, split by user, in the app first, where users come back more often and show more intent. They see phase 1; everyone else keeps today's experience. Detecting 2.0% to 2.3% needs about 16 × 0.02 × 0.98 ÷ 0.003² ≈ 35,000 sessions per group, close to a year at 1%, so I run two weeks at 1% to check guardrails, then 10% for about a month. Second readout for the monthly habit: the share who follow a valuation or claim a home and return the next month. Stop if agent complaints rise or CVR falls.
