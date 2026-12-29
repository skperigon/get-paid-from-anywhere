---
order: 1
idea: 25
status: published
path: "guides/dodo-payments-supported-countries"
title: "Dodo Payments Supported Countries (2026): Full List, ID Rules & Excluded Countries"
h1: "Dodo Payments supported countries"
description: "Dodo Payments supports 177 countries and territories based on the government ID you verify with, not your company's country. New sellers from Nigeria, Bangladesh, Egypt, Morocco and Ukraine are not accepted, and Pakistan and Kenya are not listed. Checked 2026-12-24."
checkedOn: "2026-12-24"
sources:
  - "https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories"
  - "https://dodopayments.com/pricing"
  - "https://polar.sh/docs/merchant-of-record/supported-countries"
  - "https://docs.creem.io/merchant-of-record/supported-countries"
  - "https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle"
faqs:
  - q: "How many countries does Dodo Payments support?"
    a: "177 countries and territories were on Dodo Payments' accepted countries list on 2026-12-24 (page last modified August 27, 2026). Dodo says payouts and merchant accounts are only available in listed countries and the list changes over time."
  - q: "Does Dodo Payments check where my company is registered or where I am from?"
    a: "Both, for companies. Dodo says eligibility is based on the country that issued the government ID you verify with, not just where your company is registered or where you pay tax. For a registered entity, Dodo checks the country of incorporation plus the government ID of every director and beneficial owner. Checked 2026-12-24."
  - q: "Can I open a US LLC to get approved by Dodo Payments?"
    a: "No. Dodo explicitly states that registering a company in a supported country does not by itself make an account eligible. If any director or beneficial owner can only verify with a government ID from an unlisted country, Dodo says the account cannot be onboarded. A US LLC can still help with Stripe and US banking; see our guide on using a US LLC for Stripe. Checked 2026-12-24."
  - q: "Can new sellers from Nigeria, Bangladesh, Egypt, Morocco or Ukraine join Dodo Payments?"
    a: "No. Dodo lists 11 countries as grandfathered under a policy dated March 23, 2026: Bangladesh, Egypt, Equatorial Guinea, Eritrea, Marshall Islands, Micronesia, Morocco, Nauru, Nigeria, Tuvalu and Ukraine. Existing merchants who were already transacting before the country was added may continue under enhanced monitoring, but new merchants from those countries are not eligible. Checked 2026-12-24."
  - q: "Is Pakistan or Kenya supported by Dodo Payments?"
    a: "No. Neither Pakistan nor Kenya was on Dodo Payments' 177-country accepted list on 2026-12-24. Polar and Creem both listed Pakistan and Kenya for payouts on the same date."
  - q: "Is India supported by Dodo Payments?"
    a: "Yes. India is on Dodo's accepted countries list, and Dodo's pricing page publishes an India domestic rate of 4% + 15 cents for local Indian debit/credit cards and UPI payments in INR, plus international payment fees for cross-border sales. Checked 2026-12-24."
---

Dodo Payments supports sellers in 177 countries and territories, and eligibility is decided by the country that issued your government ID rather than where you live or where your company is registered. New sellers from Nigeria, Bangladesh, Egypt, Morocco and Ukraine are not accepted (grandfathered only), and Pakistan and Kenya are not on the list (checked 2026-12-24 on Dodo's [accepted countries page](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories)).

Dodo Payments is a merchant of record: it sells to your customers, collects and remits sales tax and VAT, and pays you out. Verify your country status before you integrate.

## How Dodo decides who can sell

From Dodo's accepted countries page, checked 2026-12-24:

| Account type | What Dodo checks (checked 2026-12-24) |
| --- | --- |
| Individual | The country that issued your own government-issued ID |
| Registered company | The country of incorporation, plus the government-issued ID of every director and beneficial owner |

- Registering a US, UK or other supported-country company does not make you eligible on its own. If any director or beneficial owner can only verify with an ID from an unlisted country, Dodo says the account cannot be onboarded.
- Tax residence, a residence permit and a local bank account help, but Dodo says none of them replace a government ID issued by a listed country.

## Notable countries: Dodo vs Polar, Creem and Paddle

Checked 2026-12-24 on each provider's published country docs:

| Country | Dodo Payments | [Polar](/provider/polar/) | Creem | [Paddle](/provider/paddle/) |
| --- | --- | --- | --- | --- |
| India | Listed (4% + 15c domestic INR rate) | Listed | Listed | Not excluded |
| Brazil | Listed | Listed | Listed | Not excluded |
| Turkey (Turkiye) | Listed | Listed | Listed | Not excluded |
| Vietnam | Listed | Listed | Listed | Not excluded |
| Pakistan | Not listed | Listed | Listed | Not excluded |
| Kenya | Not listed | Listed | Listed | Not excluded |
| Nigeria | Grandfathered only (no new sellers) | Listed | Listed | Not excluded |
| Bangladesh | Grandfathered only (no new sellers) | Listed | Listed | Not excluded |
| Egypt | Grandfathered only (no new sellers) | Listed | Listed | Not excluded |
| Morocco | Grandfathered only (no new sellers) | Not listed | Listed | Not excluded |
| Ukraine | Grandfathered only (no new sellers) | Not listed | Listed | Partial (sanctioned regions excluded) |

## The 11 grandfathered countries (no new sellers)

Under Dodo's policy dated March 23, 2026, merchants who were already receiving services before a country moved to the prohibited list may continue under enhanced monitoring (unless active sanctions or regulatory restrictions apply). New merchants from these 11 countries are not eligible to onboard:

- Bangladesh, Egypt, Equatorial Guinea, Eritrea, Marshall Islands, Micronesia, Morocco, Nauru, Nigeria, Tuvalu and Ukraine.

Dodo notes the list is updated regularly to reflect FATF, OFAC, UN and EU AML/CFT directives, so check the [live accepted countries page](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories) before applying.

## What Dodo charges

From Dodo's [pricing page](https://dodopayments.com/pricing), checked 2026-12-24:

- **US domestic cards and wallets:** 4% + 40 cents
- **International cards and payment methods:** +1.5%
- **Subscriptions:** +0.5%
- **India domestic INR (local cards and UPI):** 4% + 15 cents
- **ACH and SEPA Direct Debit:** flat 1.5%, capped at $15 (ACH) and 15 EUR (SEPA), replacing the card fee with no international or subscription surcharge
- **PayPal and buy now, pay later:** +3%
- **Disputes, refunds and payouts:** $30 per dispute, $1 per refund, applicable bank charges for USD SWIFT payouts (checked 2026-12-28); standard payouts free, with a $5 fee on payouts under $1,000

## If Dodo does not accept your country

- **Pakistan, Kenya, Nigeria, Bangladesh or Egypt:** [Polar](/provider/polar/) and Creem both listed these countries for payouts on 2026-12-24. See [Polar vs Dodo Payments](/compare/polar-vs-dodo-payments/), [Creem vs Dodo Payments](/compare/creem-vs-dodo-payments/) and [receiving international payments in Pakistan](/guides/receive-international-payments-pakistan/).
- **Morocco or Ukraine:** Creem listed both countries on 2026-12-24; see [Stripe alternatives in Ukraine](/guides/stripe-alternatives-ukraine/) and [Morocco](/country/morocco/).
- **Selling software outside Paddle's unsupported list:** See [Paddle fees, payouts and countries](/provider/paddle/) and [Dodo Payments vs Paddle](/compare/dodo-payments-vs-paddle/).
- **Need Stripe instead of an MoR:** While a US LLC will not unlock Dodo Payments (because of Dodo's ID rule), non-US founders often form a US LLC to apply for Stripe and a US bank account. See [how a US LLC works for Stripe](/guides/us-llc-for-stripe/) or compare formation options like [StartGlobal](https://startglobal.co/?via=founderpayouts) (affiliate link; read our [StartGlobal overview](/provider/startglobal/) and [StartGlobal vs Stripe Atlas](/compare/startglobal-vs-stripe-atlas/)).
- **Browse all countries:** See the [Stripe alternatives](/stripe-alternatives/) hub. Note that [Lemon Squeezy has closed to new sellers](/guides/lemon-squeezy-supported-countries/).

This page is not legal, tax or financial advice. Verify current eligibility and fees with the provider before applying. Some provider links on this site are affiliate links. They are marked, and the [affiliate disclosure](/affiliate-disclosure/) lists them.

If Dodo Payments or Paddle does not fit your country, see [Paddle alternatives by fees, payouts and countries](/guides/paddle-alternatives/).
