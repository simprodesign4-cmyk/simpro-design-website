SIMPRO_DESIGN WEBSITE — DEVELOPMENT BUILD
=========================================

Project status
--------------
This is a fresh reconstruction of the SIMPRO_DESIGN website based on the
approved Phase 4 architecture and Phase 5 content/design specification.

Included pages:
- index.html — Home
- about.html — About
- services.html — five core services
- portfolio.html — honest portfolio-in-progress notice
- products.html — The ABC of PixelLab guide
- contact.html — local enquiry-message preparation
- privacy.html — incomplete draft framework
- terms.html — incomplete draft framework

Assets:
- assets/css/style.css
- assets/js/config.js
- assets/js/main.js
- assets/images/ (reserved for approved brand assets and genuine portfolio work)

Important configuration before launch
-------------------------------------
Open assets/js/config.js and set:
1. whatsappNumber: verified international WhatsApp number, digits only.
2. emailAddress: verified business email address.
3. selarProductUrl: verify the actual product listing and replace if needed.

The current Selar URL is carried forward as provisional:
https://selar.com/q711989919

The current brand mark is a text-based SD placeholder. Replace it with the
approved SIMPRO_DESIGN logo once the actual logo asset is available. Do not
rename or assume a logo file path; update the markup and styling to match the
real asset.

Contact form behaviour
----------------------
The form validates the fields and prepares a message in the visitor's browser.
It does NOT send data to a server, store submissions, or automatically email
SIMPRO_DESIGN. The visitor must copy the prepared message and send it through
a configured contact channel. Do not describe this as an online submission
system.

Portfolio
---------
No fictional projects or testimonials are included. Add only genuine work
that SIMPRO_DESIGN has permission to publish. Place image files in
assets/images/ and add accurate captions and alternative text.

Legal pages
-----------
Privacy Policy and Terms and Conditions are draft frameworks only. Complete
them against actual business practices, payment arrangements, refund policy,
data handling and applicable Nigerian law. Obtain appropriate legal review
before publication.

How to run locally
------------------
Option A — Visual Studio Code Live Server:
1. Extract the project folder.
2. Open Visual Studio Code.
3. Select File > Open Folder and choose SIMPRO_DESIGN_WEBSITE.
4. If Live Server is installed, right-click index.html and select
   "Open with Live Server".
5. Test the navigation, all pages, service links, enquiry form and mobile view.

Option B — no extension:
Open index.html in a modern browser. Most static features work without a
local server. Use Live Server for more reliable local testing.

Before deployment
-----------------
- Replace the SD placeholder with the approved logo.
- Configure verified WhatsApp and email details.
- Verify the Selar product URL and product information.
- Add genuine portfolio samples and permissions.
- Complete legal pages.
- Test desktop, tablet and mobile layouts and keyboard navigation.
- Check all links, spelling, metadata, contrast and form behaviour.
- Configure analytics only after selecting a privacy-appropriate tool and
  updating the privacy notice.
- Deploy only after these checks. No hosting or deployment is included here.

Brand system
------------
Deep blue #0B1F3A
Near black #111827
White #FFFFFF
Orange #F97316
Light neutral #F3F4F6
Muted text #64748B

No framework, build process or paid dependency is required. Google Fonts is
requested for Inter; the site falls back to Arial if unavailable.


PHASE 7 — SEO AND MARKETING
---------------------------
This build includes robots.txt, a custom 404 page and social preview metadata.
See PHASE7_SEO_AND_MARKETING.md for keyword themes, an eight-week content plan,
channel strategy, measurement formulas and launch dependencies.

A valid XML sitemap and canonical URLs have deliberately not been generated:
the public domain has not yet been confirmed. Do not publish a sitemap with
placeholder URLs. Configure canonical URLs, sitemap.xml and the Sitemap line
in robots.txt only after the real domain is connected.


PHASE 8 — TESTING AND LAUNCH
----------------------------
Cloudflare Pages baseline security headers are included in `_headers`.
See PHASE8_TESTING_AND_LAUNCH.md for deployment preparation, functional
acceptance checks, security notes and rollback guidance.

This archive is not deployed. No public domain, DNS, production HTTPS,
Search Console property or production analytics has been verified.

PHASE 9 — OPTIMIZATION
See PHASE9_OPTIMIZATION_PLAN.md for conversion journeys, local event hooks, KPI definitions, review cadence and launch prerequisites.
Use OPTIMIZATION_KPI_TRACKER.csv as the monthly data register and PHASE9_MONTHLY_REVIEW_GUIDE.txt for the monthly review. These are blank templates; no website performance data is prefilled.
The `simpro:conversion` browser events are local only. No analytics provider is connected and no event data is transmitted.
