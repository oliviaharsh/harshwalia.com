/*
 * Research data: one entry per company, each with every published note (newest is shown on top).
 * Used by index.html (company list) and research/company.html (one company's page).
 *
 * To publish a new note on a company: add an object to its `notes` array. The company page and the
 * home page pick the newest note by `date` automatically. Paths in `url` are relative to /research/.
 * Every figure here must match the note it comes from.
 */
window.RESEARCH_COMPANIES = [
    {
        id: 'easyjet',
        firm: 'easyJet plc',
        ticker: 'EZJ',
        exchange: 'LSE',
        sector: 'Airlines · Travel & Leisure',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/EasyJet_logo.svg',
        about: 'UK-based low-cost airline flying about 104 million seats a year across Europe, plus the '
             + 'easyJet holidays package business. Financial year ends 30 September. Subject to Apollo\'s 715p '
             + 'cash offer, approved by shareholders on 11 November 2026, with completion expected in Q1 2027.',
        status: 'Interim page built from my finished three-statement model (15 December 2026). My full written '
              + 'note will replace it. The 16 September 2026 note has been withdrawn.',
        notes: [
            {
                id: 'easyjet-2026-12-15',
                date: '2026-12-15',
                dateLabel: '15 Dec 2026',
                type: 'Interim model update',
                title: 'easyJet plc: the 715p offer is worth taking',
                url: 'easyjet.html',
                valuation: 'overvalued',
                verdict: 'Sell: take the 715p cash',
                value: '498p',
                valueLabel: 'Standalone DCF value',
                price: '700p',
                priceLabel: 'Share price, 14 Dec 2026',
                reference: '715p',
                referenceLabel: 'Apollo cash offer',
                upside: '-30.3%',
                method: 'Three-statement model · DCF (WACC 8.94%, growth 2%)',
                summary: 'My three-statement model values easyJet at 498p a share (range 460p to 569p). Apollo\'s '
                       + '715p cash offer is 43% above that, and the shares at 700p already hold 98% of it. '
                       + 'Verdict: sell, or take the cash.',
                thesis: [
                    'The offer is 43% above my standalone value of 498p and above the top of my range (569p)',
                    'At 700p only 15p (2.1%) is left for waiting until completion and carrying the deal risk',
                    'Before the bid the shares were cheap: 394p on 28 May 2026, 21% below my value',
                    'From 2023 to 2025 the price averaged 490p and sat inside my value range on 73% of trading days'
                ],
                risks: [
                    'If the deal failed, 394p (pre-bid) and 498p (my value) are 29% to 44% below today\'s price',
                    'EU ownership and effective control rules: Apollo will hold up to 49.9% of the new parent',
                    'Approvals still open: foreign investment reviews, airline licences and the High Court sanction',
                    'Rollover shares are unlisted with a three-year lock-up, valued by Barclays at 579p to 639p, below the cash'
                ]
            }
        ]
    },
    {
        id: 'airbnb',
        firm: 'Airbnb, Inc.',
        ticker: 'ABNB',
        exchange: 'NASDAQ',
        sector: 'Travel & Leisure',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg',
        about: 'Online marketplace for short-term stays and experiences. Listed on NASDAQ since its IPO in '
             + 'December 2020.',
        status: '',
        notes: [
            {
                id: 'airbnb-2020-12-10',
                date: '2020-12-10',
                dateLabel: '10 Dec 2020',
                type: 'Case study',
                title: 'Airbnb, Inc. IPO Valuation',
                url: 'airbnb-ipo.html',
                valuation: 'overvalued',
                verdict: 'Overvalued at the IPO price',
                value: '$40.28',
                valueLabel: 'Base case value',
                price: '$68.00',
                priceLabel: 'IPO price',
                reference: '',
                referenceLabel: '',
                upside: '-40.8%',
                method: 'DCF + Trading Comps',
                summary: 'At $68 the market was buying the narrative, not the business. A five year DCF anchored to '
                       + 'UNWTO recovery scenarios puts base case fair value at $40.28. Historical case study, '
                       + 'December 2020.',
                thesis: [
                    'Strong platform economics: ~75% gross margin, take rate rising from 11.4% to 14.1%',
                    'Domestic STR demand outpacing international travel recovery post-COVID',
                    'Brand moat maturing, with S&M spend declining from 43% to 22% of revenue',
                    'FCF-generative at scale: $505M FCF in FY2018'
                ],
                risks: [
                    'IPO priced at $68 implies ~$100B Day-1 EV, far above any DCF scenario',
                    'Adj. EBITDA negative in FY2019 and FY2020; profitability timeline uncertain',
                    'Revenue fell 32% YoY in 9M 2020, so COVID recovery speed is the key model assumption',
                    'Heavy post-IPO SBC and $2B emergency debt burden'
                ]
            }
        ]
    }
];

/* Newest note first. */
window.researchNotesNewestFirst = function (company) {
    return (company.notes || []).slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
};
