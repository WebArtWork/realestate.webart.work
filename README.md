# Real Estate

A property learning platform prepared for `realestate.webart.work`, based on the Business Angular 22 application.

## Current release

Marigold light and Lumen Dark use the orange-and-ivory Real Estate identity. The site has dedicated Ukrainian social cards for its top-level pages, 283 bilingual theories in 12 searchable topics, practice/simulator/tool overviews, glossary, about, privacy, credits and account preferences. Ukrainian is the default interface language.

The four entry paths lead into a theory library covering property fundamentals, brokerage, investment, valuation, management, development, architecture, construction, law, commercial property, markets and marketing. Every theory has English and Ukrainian short and detailed versions, original source links, its own prerendered URL, adjacent/topic navigation, short/full printing and device-local study marks. Search and topic filters are stored in the URL. The supplied platform concept is preserved in `PLATFORM_BRIEF.md`.

Exercises, simulator, calculators, maps, contract reviews, floor-plan builder, portfolios and classroom functionality are future releases. The copied Business lesson/practice engines and source data are preserved on disk for reuse; their content is not published as Real Estate learning material.

## Theory sources

The 283 supplied Markdown originals are preserved in `content/realestate-theories/`. `content/realestate-import.json` records each file's archive and SHA-256 hash, plus archive hashes. The importer parses content as data and verifies every original hash. It generates a small catalog, one lazy lesson file per theory and SEO data; the full bilingual texts are not included in the initial browser bundle. Individual lessons use the theory catalogue's social card.

```sh
npm run theories:import
npm run theories:verify
npm run build:seo
npm run theories:verify -- --built
```

The verifier compares all short/detailed text and source links against the originals in both languages, and with `--built` checks all 283 Ukrainian prerendered pages, metadata and canonicals. `tools/theory/extract-realestate.py` can reproduce extraction from the ten original Downloads ZIPs and refuses changed existing originals. Topic-neighbor recommendations are generated navigation, not references added to the source content.

## Development

```sh
npm ci
npm start
npm run build:seo
```

Output: `dist/app/browser`. The application consumes published `@wawjs/*` packages and keeps Angular. The selected Better Design tokens and materials are adapted to the existing semantic Angular controls, with one Solar linear icon family and self-hosted Inter in both themes. The light action label and link/focus colors are adjusted for readable contrast while retaining Marigold's orange fill.

The TypeScript entry list compiles the active browser/server import graphs rather than every archived Business module and generated JSON file. If the host's parallel Angular workers stall, the supported local build settings `NG_BUILD_MAX_WORKERS=2` and `NG_BUILD_PARALLEL_TS=0` were used successfully during verification.

## Accounts and deployment

Appearance and language preferences work without an account. Google sign-in inherits the shared learning Firebase configuration and requires separate verification. The public account page exposes preferences and sign-out; copied global-account deletion controls are not exposed. Future Real Estate progress has separate browser keys and Firestore document IDs. No Firebase rules or native clients were deployed.

The native workflow remains manual and names Real Estate. Native association files from the copied app are excluded from the web build pending real client provisioning. A push to `master` publishes the site to GitHub Pages.

See `DESIGN_REVIEW.md` for validation and scope. The original Business introduction remains in `BUSINESS_BASE_README.md`.
