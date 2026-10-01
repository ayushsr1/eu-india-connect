# eTranslation Setup

The `/translate` page uses the European Commission eTranslation API. Configure these server-side variables in the deployment environment (never expose the credentials as `VITE_` variables):

- `ETRANSLATION_USERNAME`: eTranslation application name. `EU_DGT_USERNAME` is accepted as a legacy alias.
- `ETRANSLATION_PASSWORD`: eTranslation application password. `EU_DGT_PASSWORD` is accepted as a legacy alias.
- `DATABASE_URL`: Neon connection string for asynchronous translation job and callback storage.
- `ETRANSLATION_CALLBACK_BASE_URL`: Public HTTP(S) callback base for the same environment and database, ending in `/api/translation` (for example, `https://euindiaconnect.com/api/translation`). Required so local requests do not accidentally write callbacks to production. For local development, expose the dev API through a public HTTPS tunnel and use its `/api/translation` URL.
- `ETRANSLATION_API_BASE`: Optional API base URL. Defaults to `https://language-tools.ec.europa.eu/etranslation/api`.

The app submits text to `/api/translation`, polls `/api/translation/status/:id`, and receives success and failure notifications under `/api/translation/`. Text snippets return translated text in the success notification, so a `deliveries` destination is not used.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
