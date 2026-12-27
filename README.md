# GlobeTrek by Mahgiiban

[Visit GlobeTrek](https://mahgiiban-globetrek.dinesh-6898.chatgpt.site) · Sign-in may be required.

![GlobeTrek travel artwork](web/assets/hero.webp)

Responsive travel planner built from HTML, CSS and vanilla JS, with a Cloudflare Worker for fixed, validated external provider requests.

## Run and check
- `npm run dev` generates the Worker and starts a local preview adapter. Production runs the Worker, not the Node preview adapter.
- `npm run build` bundles static assets/secrets-free client code and the Worker into `dist/server/index.js`.
- `npm run validate` validates the deployment artifact.
- `npm test` checks worker routes, validates inputs, and tests hotel offer normalization using mocked provider responses. Fixtures are only used by tests, never displayed by the site.

## Live sources and features
Open-Meteo geocoding and weather, exact-name REST Countries lookup, OpenStreetMap raster tiles, and Overpass place searches. Provider data/coverage is best-effort; the UI retries read-only public sources directly from the visitor’s browser when a hosting-side API connection fails, and displays unavailable states and external searches rather than generating imaginary listings. Hotel credentials stay server-side and are never retried from the visitor’s browser. OpenStreetMap attribution is provided; the student project performs limited on-demand requests and caches recent data. Review API and tile policies before large-scale or commercial use. Destination imagery is AI-generated and is not documentary photography.

## Hotel availability and pricing
By default, GlobeTrek does **not** have an authorized hotel inventory key. The booking panel generates destination/date/guest/room-aware searches on Booking.com and Expedia. The consumer booking sites validate the actual availability, prices, fees and booking. Currency selection is passed to Booking.com; each provider controls final currency and occupancy behavior. No purchase, reservation, payment or checkout is performed by GlobeTrek.

To enable prices inside GlobeTrek:
1. Obtain authorized **production** Nuitée/LiteAPI access from https://dev.liteapi.travel/ (test/sandbox prices are not real inventory).
2. In the host/site environment-secret settings, set `LITEAPI_KEY` as a secret. Do not store it in Git or frontend code or share it in chat. The `POST /api/hotel-rates` route will read it only on the Worker. Redeploy and verify with the production provider.
3. The route validates destination coordinates, dates, currency, nationality and occupancy; requires a signed-in visitor and limits the per-isolate request rate. It calls the documented v3.0 `/hotels/rates` endpoint. Only returned named hotels with complete positive matching-currency totals are shown. Booking links run independent external searches and are not confirmation of the displayed quote. Before enabling direct booking, implement provider-specific revalidation and reservation/checkout separately.

API references: https://docs.nuitee.com/reference/post_hotels-rates ; https://open-meteo.com/en/docs ; https://operations.osmfoundation.org/policies/tiles/ .

Device-local saved list and theme preferences; no server user database. Location is requested only following an explicit visitor click. No private API key is currently configured.
