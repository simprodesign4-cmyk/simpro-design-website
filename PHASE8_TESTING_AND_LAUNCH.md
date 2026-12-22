# SIMPRO_DESIGN — Phase 8 Testing and Launch Guide

## Scope
This phase prepares the static website for Cloudflare Pages and adds baseline security headers. It does not publish the website or connect a domain.

## Before deployment
1. Replace the temporary SD text mark with the approved logo.
2. Configure verified WhatsApp and business email details in `assets/js/config.js`.
3. Verify the Selar product URL, product contents, price and seller terms.
4. Add only genuine portfolio samples cleared for publication.
5. Complete the Privacy Policy and Terms and Conditions against actual business practices and obtain appropriate legal review.
6. Confirm the public domain before adding canonical URLs or generating the production sitemap.

## Cloudflare Pages deployment
Recommended route: GitHub connected to Cloudflare Pages.
1. Create a private GitHub repository for the website.
2. Extract this ZIP and open the `SIMPRO_DESIGN_WEBSITE` folder in VS Code.
3. Initialise Git, commit the project and push it to the repository. Do not commit passwords, private keys, `.env` files or customer data.
4. In Cloudflare, open Workers & Pages and create a Pages project connected to the repository.
5. Select the intended production branch.
6. For this plain HTML/CSS/JavaScript site, leave the build command empty and set the build output directory to the project root (`/` or `.` as accepted by the current setup screen).
7. Deploy and wait for Cloudflare to report completion.
8. Test the generated preview URL before connecting the custom domain.
9. Connect the confirmed domain using the current Cloudflare instructions and verify DNS and HTTPS.

Cloudflare interface labels may change. Follow the current account prompts.

## Security header notes
The `_headers` file contains baseline browser security headers. The Content Security Policy permits the Google Fonts stylesheet and font files used by the site. If analytics, embedded media, external images or other third-party services are added, review the policy deliberately rather than allowing all scripts.

Strict-Transport-Security is intended for an HTTPS-only site. Confirm HTTPS is active on the production domain before relying on it.

## Functional acceptance checklist
- [ ] Home page and all navigation links work.
- [ ] Mobile navigation works.
- [ ] Keyboard navigation and skip link work.
- [ ] All five service links open the correct service sections.
- [ ] Service enquiry links preselect the correct service.
- [ ] Required contact fields validate.
- [ ] Form clearly says it prepares a message and does not send it.
- [ ] Copy action works, with a usable manual selection fallback.
- [ ] Verified WhatsApp and email links work.
- [ ] Selar link opens the verified product listing.
- [ ] Portfolio samples are genuine and approved.
- [ ] Legal pages reflect actual practices.
- [ ] 404 page provides a route home.
- [ ] No broken links, missing assets or browser console errors.
- [ ] Mobile, tablet and desktop layouts are reviewed.
- [ ] Text remains usable at 200% zoom and focus states are visible.
- [ ] Production site resolves over HTTPS.
- [ ] Search Console and Bing verification are completed after domain connection.

## Rollback
Retain the previous known-good Git commit before each production deployment. If a deployment causes a critical fault, use Cloudflare Pages deployment history to roll back, then fix and retest before redeploying.

## Launch acceptance
Do not announce launch until the confirmed domain works over HTTPS, pages and links are tested, contact and Selar details are verified, legal pages are complete, and mobile/desktop checks are finished.
