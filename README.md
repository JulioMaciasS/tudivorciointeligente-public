# TuDivorcioInteligenteDemo Snapshot

This repository is a sanitized snapshot of the TuDivorcioInteligenteDemo Next.js build, shared to showcase the UI flow without exposing client data or production integrations.

## Live References
- Real website live site: **https://www.tudivorciointeligente.com**
- Feature walkthrough blog: [Insert blog post URL here]

## Branches
- `main`: demo-ready branch intended for hosting and sharing the sanitized build.

## What to Know
- Secrets removed: no API keys or sensitive credentials are tracked in this repo.
- Runnable as-is: the app runs locally with no external services required.
- Reference only until configured: browse the code to understand layout, animations, and UI composition.

## Demo UI-Only Modifications
This demo branch is configured to showcase the UI without exposing real data or allowing live submissions:

- Contact and guide forms are local UI-only components that do not submit data.
- The contact CTA routes to `/gracias` to demonstrate a full flow without a backend.
- Scheduling is represented by static demo slots instead of a live booking widget.
- The map is an embedded demo map and does not represent a real office location.
- Branding, contact details, and media assets were updated to demo-safe placeholders where needed.

## Cookies & Analytics in the Demo
- No analytics or consent scripts are enabled in this snapshot.
- If you add analytics later, use demo-specific IDs to avoid connecting to production tooling.

## Feature Overview
- Public marketing site: hero banners, value props, CTA buttons, and guide download flow.
- Contact page: demo form fields, sample phone/email, and an embedded map.
- Thank-you flow: `/gracias` page with follow-up content and demo scheduling blocks.
- Legal pages: privacy policy and cookie policy with demo-only copy.
- Animations: Framer Motion reveals and scroll-based transitions.

## How to Make It Work Locally
### Install and run
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Implementation Pointers
- App shell and metadata: `app/layout.js`
- Home flow composition: `app/page.js` and `src/components/home/*`
- Thank-you flow: `app/gracias/page.js`
- Guide form flow: `app/formulario-guia-gratuita/page.js`
- Contact section and demo form: `src/components/home/ContactSection.js`
- Demo scheduling: `src/components/home/BookAppointment.js`
- Shared nav/footer: `src/components/coreComponents/NavBar.js` and `src/components/coreComponents/Footer.js`
- Policies: `src/components/coreComponents/PrivacyPolicy.js` and `src/components/coreComponents/Cookies.js`

## Housekeeping
- `.env` files and build outputs are excluded to keep secrets out of the repo.
- Replace placeholder assets under `public/images/` with your own branding as needed.
