# SIMPRO_DESIGN — Phase 7 SEO and Marketing Implementation

## Status and boundary

This phase implements initial, domain-independent SEO foundations. It does not publish the website, submit it to search engines, create social accounts, run advertisements, or verify sales performance.

Confirmed business scope:
- Graphics Design
- Academic Research Support
- Presentation Design
- Photo Retouching
- App & Website Development
- Digital product: The ABC of PixelLab — Beginner to Professional Practical Guide

The website is a static HTML/CSS/JavaScript project. Service enquiries are quotation-based. Selar is the intended external checkout/delivery route for the digital guide, subject to verification.

## Implemented in this build

- Added `robots.txt` with a basic crawl permission policy.
- Added `404.html` using the website's visual system.
- Added Open Graph and Twitter summary metadata to the main content pages.
- Retained page-specific HTML titles and meta descriptions.
- Kept the 404 page out of search indexing with `noindex`.
- Kept unverified domain and social profile details out of the implementation.

## Search-engine setup still requiring a real domain

Do not publish a sitemap or canonical URLs using an invented domain.

After purchasing/connecting the actual domain:
1. Replace any temporary hosting URL with the chosen canonical domain.
2. Add a canonical URL to each indexable page, using its exact public URL.
3. Generate `sitemap.xml` containing the public URLs for Home, About, Services, Portfolio, Digital Products, Contact, Privacy Policy and Terms.
4. Add `Sitemap: https://YOUR-CONFIRMED-DOMAIN/sitemap.xml` to `robots.txt`, replacing the example with the actual domain.
5. Set up Google Search Console and Bing Webmaster Tools for the verified domain.
6. Submit the sitemap and inspect indexing reports.
7. Confirm HTTPS, redirects, mobile rendering, page titles, descriptions and crawl access.

Do not index staging/preview URLs as the permanent website. Do not submit a sitemap until it contains valid canonical URLs.

## Keyword direction

These are initial keyword themes, not verified search-volume findings. Validate them with Search Console and a keyword research tool after launch.

| Page/service | Initial keyword themes |
|---|---|
| Home | professional design services; academic research support; digital solutions |
| Graphics Design | graphic design services; flyer design; business design materials |
| Academic Research Support | academic research support; proofreading; research formatting |
| Presentation Design | presentation design; PowerPoint presentation design |
| Photo Retouching | photo retouching; portrait photo enhancement |
| App & Website Development | website development; web application development; mobile app development |
| Digital Products | PixelLab guide; learn PixelLab; PixelLab practical guide |

Use keywords naturally. Avoid repeating phrases unnaturally, creating near-duplicate pages, or claiming to be the best/leading provider without evidence.

## On-page content rules

- One clear H1 per page.
- Use descriptive H2/H3 headings that explain the section.
- Give every page a unique title and meta description.
- Use descriptive internal link text rather than "click here".
- Add meaningful alternative text to informative images; use empty alt text for purely decorative images.
- Compress images and use modern formats such as WebP where supported.
- Add dimensions to image elements to reduce layout shifts.
- Keep paragraphs concise and answer the visitor's likely question.
- Link service descriptions to the relevant enquiry route.
- Do not publish placeholder portfolio entries as completed client work.
- Do not add unsupported testimonials, certifications, years of experience or customer statistics.

## Content marketing plan — first 8 weeks

Publish only when the content is accurate and useful. A practical starting cadence is one substantial article or guide every two weeks, supported by short social posts.

| Week | Content topic | Purpose |
|---|---|---|
| 1 | How to prepare a clear brief for a graphics design project | Attract better-qualified design enquiries |
| 2 | Five things to prepare before requesting a presentation design | Reduce enquiry friction |
| 3 | Proofreading, editing and formatting: what each one means | Explain ethical academic support boundaries |
| 4 | What makes a photo retouch look natural? | Demonstrate service approach |
| 5 | What to consider before building a business website | Attract development enquiries |
| 6 | How to plan the pages and features of a small-business website | Educate potential development clients |
| 7 | Beginner PixelLab design workflow: learn, practise, design and create | Support interest in the PixelLab guide |
| 8 | Common design layout mistakes and how to improve visual clarity | Build topical relevance and product/service awareness |

Article pages should include a clear next step to the relevant service page or digital product listing. Do not publish an article solely to repeat keywords.

## Channel strategy

### Facebook
- Audience: students, graduates, entrepreneurs and small-business operators.
- Content: selected genuine design work, educational explainers, service breakdowns and product information.
- CTA: direct visitors to the relevant website page or verified WhatsApp contact.
- Metrics: reach, meaningful engagement, website visits, qualified enquiries and attributable sales.

### Instagram
- Audience: visually oriented individuals, creators, entrepreneurs and brands.
- Content: carousels explaining design decisions, short process videos, before/after photo edits where permission exists, and genuine portfolio samples.
- CTA: service enquiry or product page.
- Metrics: profile visits, saves, shares, link clicks and qualified enquiries.

### WhatsApp Business
- Purpose: enquiry handling and customer communication, not unsolicited bulk messaging.
- Configure a complete business profile, service descriptions, business hours and greeting/away messages.
- Use labels to track new enquiry, awaiting brief, quotation sent, in progress and completed.
- Obtain permission before sending promotional broadcasts.
- Metrics: enquiries received, response time, qualified enquiries, quotations accepted and repeat customers.

### Search
- Purpose: capture people actively looking for the relevant service or learning resource.
- Start with accurate pages, technical indexing setup and useful content.
- Consider paid search only after the website has a confirmed domain, functioning contact route, conversion measurement and evidence that the service can fulfil demand.
- Metrics: impressions, clicks, search queries, qualified enquiries and cost per qualified enquiry if paid campaigns are used.

### Email
- Use only a verified business email and a permission-based mailing list.
- Start with enquiry follow-up and customer communication.
- Do not add people to marketing lists without appropriate consent.
- Metrics: delivery, replies, clicks, unsubscribes and enquiries attributable to email.

### Referrals and partnerships
- Invite satisfied customers to refer people only after genuine work has been delivered.
- Explore relevant relationships with student communities, business groups, educators and complementary service providers.
- Do not imply endorsements or partnerships until formally agreed.
- Metrics: referral enquiries, conversion rate and repeat business.

## Advertising and budget discipline

No advertising budget has been confirmed. Therefore, the initial recommendation is organic distribution and measurement first.

Do not spend on paid advertising until:
- The public domain and contact details are verified.
- The service pages explain the offer clearly.
- Enquiry handling is reliable.
- A conversion can be measured.
- The service has capacity to fulfil additional demand.

When ready, test one campaign objective and one audience at a time with a capped test budget. Compare cost per qualified enquiry and completed sale, not likes alone. Stop or revise campaigns that generate irrelevant enquiries or cannot be fulfilled profitably.

## Measurement dashboard

Record monthly:
- Website sessions and traffic sources.
- Search impressions, clicks, queries and indexed pages.
- Service-page visits.
- Contact CTA clicks.
- Qualified enquiries.
- Quotations issued and accepted.
- Completed projects and revenue.
- Digital product page visits and outbound Selar clicks.
- Confirmed product sales from Selar reporting, where available.
- Repeat and referral customers.
- Customer feedback and issues requiring correction.

Core formulas:
- Enquiry conversion rate = qualified enquiries ÷ relevant website sessions × 100.
- Quote acceptance rate = accepted quotations ÷ quotations issued × 100.
- Customer acquisition cost = attributable acquisition spend ÷ new customers acquired.
- Revenue per customer = attributable revenue ÷ customers in the measured period.

Avoid reporting product sales based only on clicks to Selar. Confirm actual transactions through the seller platform's reporting.

## Outstanding launch inputs

1. Confirmed public domain and preferred canonical URL.
2. Verified business email and WhatsApp number.
3. Approved logo asset and genuine portfolio samples cleared for publication.
4. Verified Selar product URL, listing contents, price and seller refund terms.
5. Actual privacy/data handling practices and completed legal pages.
6. Decision on analytics and consent/privacy approach.
7. Confirmed social profile URLs and brand account access.

## Phase 7 completion criteria

- [x] Basic crawler instructions added.
- [x] Custom 404 page added.
- [x] Social preview metadata added.
- [x] Page-specific titles and descriptions retained.
- [x] Initial keyword themes and content plan documented.
- [x] Channel and measurement strategy documented.
- [ ] Canonical URLs and XML sitemap — blocked until domain is confirmed.
- [ ] Search Console and Bing verification — requires domain ownership.
- [ ] Analytics implementation — requires tool and privacy decision.
- [ ] Social profile links — requires verified profile URLs.
- [ ] Campaign launch — requires approved budget and conversion tracking.
