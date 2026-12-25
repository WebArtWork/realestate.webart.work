# Real Estate theory import

## Imported content

All ten supplied archives were imported: IDs 001–283 with no gaps or duplicates. The original Markdown bytes are preserved, with file/archive SHA-256 provenance. The source-to-data verifier checks all 283 originals, 566 language versions, 2,264 detailed sections and 670 source-link occurrences. The four original detailed sections per language and their limits/disclosures are preserved. Supplied content is rendered as text and emphasis, without executing HTML or instructions.

The 12 topic groups follow the supplied sequence: fundamentals (001–020), brokerage (021–043), investment (044–073), valuation (074–098), management (099–122), development (123–150), architecture (151–169), construction (170–193), law (194–217), commercial property (218–240), markets (241–265) and marketing (266–283). Generated suggestions link to nearby lessons in the same topic; these are navigation, not new source references.

## Implemented experience

The library searches both languages, titles, summaries and lesson numbers. Topic/search state survives reloads through URL query parameters; empty results offer a clear reset. The home entry cards open the relevant topic. Every lesson has a stable URL, English/Ukrainian short and full versions, all source links, previous/next and topic-neighbor navigation, local study marking/undo, and short/full printing with a clean print stylesheet. Full text remains in prerendered HTML while initially collapsed. Article language attributes use `en` and `uk` appropriately. Marigold light, Lumen Dark and the existing icons/fonts are preserved.

The library loads separately from the initial app; detailed bodies are individual lazy chunks. This keeps browsing available without downloading all detailed lessons. The shared generic Real Estate social image is reused. No theory images were generated.

## Verification

- Final `npm run build:seo` passed: 292 static routes and a 480.94 kB initial bundle, below the existing 500 kB warning budget.
- `npm run theories:verify -- --built` passed for all original bilingual data and all 283 English prerendered lesson bodies, source links, titles, descriptions, canonical URLs and shared social cover.
- Sitemap verification passed for 292 unique Real Estate URLs.
- Edge checks passed for 24 responsive renders: library and first/middle/last lessons, both themes, at 390, 1440 and 1728 px. No horizontal overflow or browser exceptions were found.
- Interaction checks passed for all 12 filters, bilingual search, reload/URL persistence, empty/reset, home links, local study/undo persistence, reused-component next/previous navigation, short/full expansion, print action and print-media visibility, and an unknown lesson URL.
- Browser source-to-render comparisons passed for every short/detailed paragraph and source link in English and Ukrainian for each of the 12 topic-entry lessons. The source/data comparison covers all 283 lessons in both languages; the static HTML comparison covers all 283 in English.
- Targeted rendered-text contrast checks passed in 12 page/theme combinations, including expanded theory text.
- Better Design review rules and comprehension checks were applied. An initial whole-document action-count flag combined controls from separate reading stages; individual reading, study and sequential-navigation panel checks pass. Search empty-state copy also passed.
- Better Design spacing reports returned `completed` for the rendered library and expanded reader across both themes and all three widths, with zero critical or serious findings. Moderate findings concern responsive auto margins/summary counts and the retained 32 px page inset versus the tool's 24 px density default. These were checked against screenshots and retained for alignment and readable line lengths. The intentionally clipped unfocused skip link is excluded from visible-hit-area measurements; focused behavior was already measured in the rebrand review.

The topic select was corrected so links arriving with a topic query also show the matching option, rather than displaying “All topics” while filtering correctly. Angular render waits were added to browser checks before reading expanded text or switching print media.

Local evidence: `../output/realestate-review/theory-qa.json`, `theory-responsive.json`, `theory-contrast.json`, `theory-spacing.json`, `theory-spacing-report-*.json`, `theories-*.png` and `theory-print.pdf`. Verification scripts for content are under `tools/theory/`.

No commits, pushes or deployments were performed. Exercises and specialist simulators/tools remain planned. Theory study marks are device-local; this release does not claim account synchronization or new dashboard functionality.
