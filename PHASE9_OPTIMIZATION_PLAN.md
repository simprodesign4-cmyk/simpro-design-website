# SIMPRO_DESIGN — Phase 9: Optimization Plan

## Status
Phase 9 optimization foundations are prepared. This is not evidence of live traffic, sales, conversion improvements or analytics activation. The site remains a static website until deployed and connected to verified business channels.

## 1. Conversion journey priorities

### Service enquiries
1. Visitor lands on Home, Services or Portfolio.
2. Visitor opens a specific service and sees what information to prepare.
3. Service enquiry link opens Contact with the service preselected.
4. Visitor completes the enquiry form and prepares a message locally.
5. Visitor must copy and send that message through a verified WhatsApp or email channel.
6. SIMPRO_DESIGN reviews scope, issues a quotation and records the outcome.

**Optimization priority:** Configure verified contact channels before launch. Until then, the form is a message-preparation aid, not a functioning submission channel. Track received enquiries manually, not merely form completions.

### Digital product
1. Visitor opens Digital Products.
2. Visitor reviews the guide description and follows the Selar link.
3. Selar handles checkout and delivery.
4. Sales must be reconciled against Selar's actual seller records.

**Optimization priority:** Verify that the supplied Selar URL resolves to the correct product, and confirm title, contents, file format, price, delivery and seller terms. Website clicks are not sales.

## 2. Conversion event hooks

The website now dispatches non-identifying browser events using `window` event name `simpro:conversion` for:
- `service_enquiry_cta`
- `product_outbound_click`
- `enquiry_message_prepared`

These events are local browser events only. They do not send information to a server, analytics provider or third party. They contain only the event name and page path; form values and personal details are not included. A future analytics provider can listen for these events after its privacy and consent requirements are reviewed. No analytics account, measurement ID or tracking script has been invented or installed.

Example integration concept (do not paste until a provider and consent approach are approved): listen for `simpro:conversion` and map the event name to the provider's event API.

## 3. KPI definitions

| KPI | Calculation | Data source |
|---|---|---|
| Qualified enquiry rate | Qualified enquiries ÷ relevant website sessions × 100 | Website analytics + enquiry log |
| Enquiry-to-customer conversion | New customers ÷ qualified enquiries × 100 | Enquiry and customer register |
| Quote acceptance rate | Accepted quotations ÷ quotations issued × 100 | Quotation register |
| Average order/project value | Revenue ÷ completed orders/projects | Sales ledger |
| Customer acquisition cost (CAC) | Attributable acquisition spend ÷ new customers acquired | Marketing spend + customer source log |
| Product click-through rate | Selar outbound clicks ÷ product-page sessions × 100 | Website analytics |
| Product purchase conversion | Confirmed Selar purchases ÷ product-page sessions × 100 | Selar sales report + analytics |
| Repeat customer rate | Customers with 2+ purchases ÷ total customers × 100 | Customer register |
| Referral share | New customers attributed to referrals ÷ all new customers × 100 | Customer source log |
| Search click-through rate | Search clicks ÷ search impressions × 100 | Search Console |

Use matching date ranges and clearly identify the denominator. Do not treat page views, CTA clicks or prepared enquiry messages as confirmed leads or sales.

## 4. Review cadence

- **Weekly:** Review every enquiry, response time, quotations due, accepted/rejected quotes, project delivery and follow-up actions.
- **Monthly:** Reconcile revenue, acquisition spend, customer sources, Selar purchases, website sessions, conversion events and search performance.
- **Quarterly:** Review which services/products attract qualified demand, margin and workload; update content and channel priorities based on evidence.

## 5. First 30-day baseline after launch

Do not set arbitrary performance targets before a baseline exists. For the first 30 complete days after public launch:
1. Record sessions and traffic sources once analytics is correctly configured.
2. Record every genuine enquiry and mark its source.
3. Record quotations issued and outcomes.
4. Record completed projects and collected revenue.
5. Record verified Selar clicks and actual sales separately.
6. Record marketing spend by channel.
7. Note missing data and avoid treating unknown values as zero.

After 30 days, set realistic targets from observed baseline and available capacity.

## 6. Optimization experiments

Run one material change at a time and compare equivalent periods where possible:
- Test clearer service-specific CTA wording.
- Test a shorter versus more detailed service enquiry brief.
- Test guide-page product description clarity after confirming actual product contents.
- Improve portfolio presentation only with genuine, permission-cleared work samples.

Record hypothesis, change date, primary KPI, comparison period and result. Do not declare a winner from a small or inconsistent sample.

## 7. Outstanding prerequisites

- Confirm public domain and deploy the website.
- Configure verified WhatsApp number and business email in `assets/js/config.js`.
- Verify the Selar listing and its claims.
- Replace the text-only SD placeholder with the approved logo.
- Add authentic portfolio samples with usage rights.
- Select an analytics provider and implement its consent/privacy requirements before enabling tracking.
- Verify privacy notice, terms, business identity and data handling with appropriate professional advice.
- Test the live site on mobile and desktop, including actual contact-channel handoff and Selar checkout destination.

## 8. Phase 9 acceptance criteria

- Conversion journeys are documented and understandable.
- Non-identifying event hooks are present without transmitting data.
- KPI definitions and data sources are documented.
- A blank monthly KPI register is supplied.
- No performance claims or fabricated baseline figures are included.
