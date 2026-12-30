---
order: 46
idea: 46
status: published
path: "compare/creem-vs-dodo-payments"
title: "Creem vs Dodo Payments for non-US founders (checked 2026-12-03)"
h1: "Creem vs Dodo Payments"
description: "Creem and Dodo Payments are both merchants of record for software and digital products. How their fees, payouts, country rules and product rules compare for founders outside Stripe's list, with a source and a checked date for every fact."
checkedOn: "2026-12-03"
sources:
  - "https://www.creem.io/pricing"
  - "https://docs.creem.io/merchant-of-record/supported-countries"
  - "https://docs.creem.io/merchant-of-record/finance/payouts"
  - "https://docs.creem.io/merchant-of-record/account-reviews/account-reviews"
  - "https://dodopayments.com/pricing"
  - "https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories"
  - "https://docs.dodopayments.com/miscellaneous/merchant-acceptance"
  - "https://stripe.com/global"
faqs:
  - q: "Is Creem cheaper than Dodo Payments?"
    a: "On the published base rates, yes for most card sales. On 2026-12-03, Creem listed one rate of 3.9% + 40 cents with no international card surcharge. Dodo listed 4% + 40 cents for US domestic cards, plus 1.5% for cards and APMs outside the US and 0.5% for subscriptions. Payout fees can change the result, especially on smaller withdrawals."
  - q: "Which one covers more countries for non-US founders?"
    a: "It depends on the country. Among places Stripe does not list, both named Chile, Peru, Vietnam, Turkey, Sri Lanka, Colombia, Argentina, Ghana and the Philippines on 2026-12-03. Creem listed Ukraine, Kenya, Nigeria and Pakistan, which Dodo does not list for new merchants. Dodo listed Ethiopia, which was not on Creem's list."
  - q: "Do I need a custom domain?"
    a: "For Creem, yes. Its account review page says every store needs a website on its own custom domain before it can take live payments. It does not accept free hosting subdomains such as github.io or vercel.app, social profiles or marketplace pages. Dodo's merchant acceptance policy does not state a custom-domain rule on the page we checked."
  - q: "Can I sell coaching or consulting through either one?"
    a: "Not through Dodo. Its merchant acceptance policy prohibits manual digital services, including custom design, development, coaching, freelancing and consulting, if most of the value is human labour. Creem's account review page lists software, SaaS, ebooks, PDFs, design assets, photos, audio and video as examples of products it supports. It does not list human services as an example, so check with Creem before you apply."
---

Creem and Dodo Payments are both merchants of record: they sell to your customer, collect and remit sales tax and VAT, and pay you out. Both are aimed at software, SaaS and digital products, which makes them common options in countries Stripe does not list. They differ on fees, payout costs, how they decide who can sign up, and what you must show before going live. Facts below come from each provider's own pages, checked on 2026-12-03.

## Fees compared

| Fee (checked 2026-12-03) | [Creem](https://www.creem.io/pricing) | [Dodo Payments](/provider/dodo-payments/) |
| --- | --- | --- |
| Base card rate | 3.9% + 40 cents | 4% + 40 cents for US domestic cards and wallets |
| International cards | None listed. Creem's pricing page shows one rate | +1.5% for cards and APMs outside the US |
| Subscriptions | None listed | +0.5% for subscriptions, addons and usage-based billing |
| PayPal | Not listed | +3% |
| Buy now, pay later | Not listed | +3% (Klarna, Afterpay / Clearpay) |
| Bank debits | Not listed | ACH 1.5% capped at $15; SEPA 1.5% capped at 15 euros, one-time only, replacing the card fee |
| India domestic | Not listed | 4% + 15 cents for Indian cards and UPI in INR, plus international fees |
| Disputes | unknown. Not shown as a line item on Creem's pricing page | $30 |
| Refunds | unknown. Not shown as a line item on Creem's pricing page | $1 per refund |
| Monthly fee | None | None |

Sources: [Creem pricing](https://www.creem.io/pricing) and [Dodo pricing](https://dodopayments.com/pricing).

### A worked example

Our own arithmetic on the published rates, for a $30 sale, before tax and payout costs:

- One-time sale, US card: Creem 3.9% of $30 plus 40 cents = $1.57. Dodo 4% of $30 plus 40 cents = $1.60.
- One-time sale, non-US card: Creem $1.57. Dodo 5.5% of $30 plus 40 cents = $2.05.
- Monthly subscription, non-US card: Creem $1.57 if no extra subscription fee applies. Dodo 6% of $30 plus 40 cents = $2.20.

Creem's single rate is lower once international or subscription surcharges appear on Dodo's bill. Payout costs, covered next, come on top.

## How you get paid

- **Creem:** the payout fee is 7 EUR/USD or 1% of the payout, whichever is higher, and is available in all 143 supported countries and territories, per its [supported countries](https://docs.creem.io/merchant-of-record/supported-countries) and [payouts](https://docs.creem.io/merchant-of-record/finance/payouts) pages. Some countries are marked with a double asterisk, which Creem says may limit payouts to personal bank accounts or may not allow business transfers.
- **Dodo Payments:** standard payouts are free, with a $5 fee on payouts under $1,000. Standard FX applies to non-USD settlements. USD payouts by SWIFT are listed as applicable bank charges (checked 2026-12-28), per its [pricing page](https://dodopayments.com/pricing).

On a $200 payout, Creem's minimum $7 (or 7 EUR) fee is larger than Dodo's free standard payout. On a $2,000 payout, Creem's 1% fee is $20, while Dodo's standard payout stays free (Dodo lists USD SWIFT payouts as applicable bank charges, checked 2026-12-28).

## Who can sign up

- **Creem:** merchants must be in one of the 143 countries and territories on its [supported countries list](https://docs.creem.io/merchant-of-record/supported-countries). Before live payments, the store must pass an [account review](https://docs.creem.io/merchant-of-record/account-reviews/account-reviews). Reviews are typically done in 1-2 working days, or up to 3 in peak periods. You need a product that is live, a website on a domain you own, visible pricing, a privacy policy and terms, and a support email on the site and on receipts.
- **Dodo Payments:** eligibility goes by the country that issued your government ID, not by where the company is registered. For a company, Dodo also checks the ID country of every director and beneficial owner, per its [accepted countries page](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories). Since March 23, 2026, merchants from Bangladesh, Egypt, Equatorial Guinea, Eritrea, Marshall Islands, Micronesia, Morocco, Nauru, Nigeria, Tuvalu and Ukraine are grandfathered: existing merchants stay, new ones are not accepted.

### Country differences (checked 2026-12-03)

Stripe's [global availability page](https://stripe.com/global) did not list the countries below. "Listed" means the name appears on that provider's own list.

| Country | Creem | Dodo Payments |
| --- | --- | --- |
| Chile | Listed | Listed |
| Peru | Listed | Listed |
| Vietnam | Listed | Listed |
| Turkey | Listed | Listed (as Turkiye) |
| Ukraine | Listed, marked with a double asterisk | Not for new merchants (grandfathered only) |
| Kenya | Listed | Not listed |
| Nigeria | Listed | Not for new merchants (grandfathered only) |
| Pakistan | Listed, marked with a double asterisk | Not listed |
| Ethiopia | Not listed | Listed |

Check the list again on the day you apply. Dodo's full list of 177 countries (checked 2026-12-16) is in [Dodo Payments supported countries](/guides/dodo-payments-supported-countries/). Compare more providers on the [Stripe alternatives](/stripe-alternatives/) hub.

## Product rules

- **Creem:** the account review page says it supports digital goods fulfilled through Creem. Examples given are software and SaaS, ebooks, PDFs, design assets, photos, audio and video. Physical goods are prohibited, along with a long list that includes gift cards spendable outside your own product, gambling, dating sites, IPTV, deepfakes and adult content. Restricted products, such as some AI image and video tools, need extra review and the Moderation API.
- **Dodo Payments:** its [merchant acceptance policy](https://docs.dodopayments.com/miscellaneous/merchant-acceptance) welcomes SaaS and AI products, digital goods, and templates, plugins and apps. It prohibits manual digital services where most of the value is human labour, including custom design, development, coaching, freelancing and consulting. Physical goods, in-person services, and licensed professional services such as legal, accounting and medical work are also excluded.

If you sell services, start with [merchant of record for freelancers](/sell/freelancers/) instead of assuming either of these will work.

## What to do this week

1. Confirm what you sell is allowed. Software and digital downloads fit both. Human services do not fit Dodo, and Creem does not list them as examples.
2. If you need payouts to Kenya, Nigeria (new accounts), Pakistan or Ukraine, Creem is the one that listed them on 2026-12-03, with possible payout limits in asterisk countries.
3. Price the whole path, including payout fees, not just the headline rate.
4. For Creem, put the product on your own domain before you apply.

This page is information, not legal, tax or financial advice.

To compare both with Paddle, see [Paddle alternatives by fees, payouts and countries](/guides/paddle-alternatives/).

Another merchant of record to compare is [Polar, with its fees and supported payout countries](/provider/polar/).
