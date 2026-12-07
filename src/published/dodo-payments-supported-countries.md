---
order: 1
idea: 25
status: published
path: "guides/dodo-payments-supported-countries"
title: "Dodo Payments supported countries, explained (checked 2026-12-06)"
h1: "Dodo Payments supported countries, explained"
description: "How Dodo Payments decides seller eligibility by ID country, which countries are grandfathered since March 2026, and what that means for founders in India, Nigeria, Bangladesh, Pakistan and Brazil."
checkedOn: "2026-12-06"
sources:
  - "https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories"
  - "https://dodopayments.com/pricing"
faqs:
  - q: "Does Dodo Payments check where my company is registered or where I am from?"
    a: "Both, for companies. Dodo's accepted countries page says entities are checked on the incorporation country and on the government ID country of every director and beneficial owner. Registering a company in a supported country does not make you eligible on its own."
  - q: "Can new sellers from Nigeria or Bangladesh join Dodo Payments?"
    a: "No. Since March 23, 2026, Dodo lists Nigeria and Bangladesh as grandfathered. Merchants who joined before then are kept, and new merchants from those countries are not eligible."
  - q: "Is Pakistan supported by Dodo Payments?"
    a: "Pakistan was not on Dodo's accepted countries list when we checked on 2026-12-06."
---

Dodo Payments is a merchant of record: it sells to your customers, handles sales tax and VAT, and pays you out. Before you build on it, check one thing first: whether you are eligible. Dodo's rules are stricter than a simple country list, and they changed in March 2026.

## How Dodo decides who can sell

According to Dodo's [accepted countries page](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories):

- **Individuals** are checked on the country of their government ID.
- **Companies** are checked on the country of incorporation **and** the government ID country of every director and beneficial owner.
- Registering a company in a supported country does not, by itself, make you eligible.

That last point matters if you were planning to form a US LLC to get around a country restriction. With Dodo, the founders' ID countries still count.

## Grandfathered countries

Dodo applies a grandfathered status to some countries, with a policy dated March 23, 2026. Existing merchants from these countries are kept. New merchants from them are not eligible:

Bangladesh, Egypt, Equatorial Guinea, Eritrea, Marshall Islands, Micronesia, Morocco, Nauru, Nigeria, Tuvalu and Ukraine.

## Status for five large founder markets

| Country | Dodo status (2026-12-06) |
| --- | --- |
| [India](/country/india/) | Listed |
| [Brazil](/country/brazil/) | Listed |
| [Pakistan](/country/pakistan/) | Not listed |
| [Nigeria](/country/nigeria/) | Existing merchants only |
| [Bangladesh](/country/bangladesh/) | Existing merchants only |

Source: [Dodo accepted countries](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories). On 2026-12-06 the page listed 177 accepted countries and territories. Dodo says payouts are only available in listed countries and that the list changes over time.

## What Dodo charges

From Dodo's [pricing page](https://dodopayments.com/pricing):

- 4% + 40 cents for US domestic cards
- plus 1.5% for international cards and plus 0.5% for subscriptions
- 4% + 15 cents for India domestic INR payments
- plus 3% for PayPal and for buy now, pay later
- $30 per dispute, $1 per refund, $25 for USD SWIFT payouts
- standard payouts free, with a $5 fee on payouts under $1,000

## If Dodo does not accept you

See the [provider index](/providers/) for other merchants of record. Paddle and Polar each publish their own country rules, and the country pages compare them side by side. Lemon Squeezy has closed to new sellers. The [Stripe alternatives](/stripe-alternatives/) hub links every country guide.
