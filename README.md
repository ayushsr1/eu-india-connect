# eTranslation Setup

The `/translate` page uses the European Commission eTranslation API. Configure these server-side variables in the deployment environment (never expose the credentials as `VITE_` variables):

- `ETRANSLATION_USERNAME`: eTranslation application name. `EU_DGT_USERNAME` is accepted as a legacy alias.
- `ETRANSLATION_PASSWORD`: eTranslation application password. `EU_DGT_PASSWORD` is accepted as a legacy alias.
- `DATABASE_URL`: Neon connection string for asynchronous translation job and callback storage.
- `ETRANSLATION_CALLBACK_BASE_URL`: Public HTTP(S) callback base for the same environment and database, ending in `/api/translation` (for example, `https://euindiaconnect.com/api/translation`). Required so local requests do not accidentally write callbacks to production. For local development, expose the dev API through a public HTTPS tunnel and use its `/api/translation` URL.
- `ETRANSLATION_API_BASE`: Optional API base URL. Defaults to `https://language-tools.ec.europa.eu/etranslation/api`.

The app submits text to `/api/translation`, polls `/api/translation/status/:id`, and receives success and failure notifications under `/api/translation/`. Text snippets return translated text in the success notification, so a `deliveries` destination is not used.

# Membership payments (Razorpay)

Membership can be paid online with Razorpay Standard Checkout (`api/_lib/payments.js`). One payment adds `MEMBERSHIP_DAYS` to the member's current end date; it is a one-time order and nothing renews. Until the key, secret and price are set, the membership page keeps the "Ask to renew" (invoice) route.

- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`: API keys from the Razorpay Dashboard. Use test keys (`rzp_test_…`) first.
- `RAZORPAY_WEBHOOK_SECRET`: secret of a Dashboard webhook pointing to `https://euindiaconnect.com/api/payments/webhook` with the `payment.captured` and `order.paid` events. The webhook credits payments whose browser closed before confirmation.
- `MEMBERSHIP_PRICE`: price in the smallest currency unit (paise for INR, cents for EUR).
- `MEMBERSHIP_CURRENCY`: optional, defaults to `INR`. Other currencies need international payments enabled on the Razorpay account.
- `MEMBERSHIP_DAYS`: optional, defaults to `365`.

Orders are recorded in the `payment_orders` table, created on first use. Staff can still set a membership by hand with `POST /api/auth/membership`.

# Identity verification

Profile identity fields are editor-only in Strapi. Profiles created through partner registration are linked to the signed-in website account automatically (the server takes the account ID from the session, never from the form). For other profiles, staff can link a website account by setting the profile's `websiteUserId`. Find the website account ID in the private Neon `users` table; never expose or accept this mapping from a public client.

Automatic identity verification is deliberately disabled until an administrator configures both:

- `STRAPI_URL` in the website deployment and the same long random `STRAPI_IDENTITY_TOKEN` secret in both the website and Strapi deployments. The token protects a narrow identity-sync endpoint; do not use a `VITE_` variable.
- At least one EBSI allowlist in the website deployment: comma-separated `EBSI_IDENTITY_CREDENTIAL_TYPES` and/or `EBSI_IDENTITY_CREDENTIAL_SCHEMA_IDS`. If both are set, a credential must match at least one configured type and at least one configured schema. Empty allowlists never auto-verify.

The website only updates a linked profile after EBSI verifies the credential and a signed presentation proves the holder DID matches the credential subject DID. A valid but unapproved credential still gets an attestation, but does not change profile identity status; the response's `identitySync.status` reports the reason. Manual reviews should set `identityStatus`, `identityVerificationMethod=manual_review`, `identityVerifiedAt`, and `identityVerifiedBy` in Strapi. The public profile displays the method and date, not the staff identity or account link.

# Partner registration

Advisers register for free at `/consultants/register`. They must be signed in to a website account. The form is checked in the browser and again on the server (`api/_lib/partner-registration.js`), then `POST /api/partners/register` sends it to Strapi, which saves it as an unpublished draft. Each website account can register once; `GET /api/partners/registration` reports `none`, `in_review` or `published`.

Nothing is public until an editor publishes the draft in Strapi (Content Manager → Profile). Strapi refuses to publish a profile whose required fields are empty. Email and phone are private and never shown on the website.

The website deployment needs:

- `STRAPI_URL` and `STRAPI_IDENTITY_TOKEN`, the same secret as in Strapi. Registration returns 503 until both are set.
- `BREVO_API_KEY` to email editors a review link for each new registration, sent to `ADMIN_EMAIL` when set, otherwise to the site address.

# FTA duty lookup data

`/tools/fta-duty-lookup` reads `public/data/fta/*.json`, generated from the European Commission's published draft schedules of the EU–India agreement. To regenerate after a new text is published, run `python scripts/build-fta-schedules.py` (needs `pypdf`; downloads the PDFs, or pass `--eu` and `--india` with local files). Staging rules live in `src/utils/ftaStaging.js`.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
