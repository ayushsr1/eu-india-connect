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
