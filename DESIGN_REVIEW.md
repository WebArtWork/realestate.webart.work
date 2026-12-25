# Real Estate rebrand review

## Result and scope

The Business Angular 22 base has been rebranded for Real Estate. The theory release adds 283 English/Ukrainian lessons in 12 searchable topics, reached through four entry paths. Exercises and specialist functionality remain planned. Archived Business content is retained on disk and excluded from public learning routes. See `THEORY_IMPORT_REVIEW.md` for the current theory-release validation.

Marigold light uses warm white `#FCFAF7` with orange `#EE7A1F`; Lumen Dark uses near-black `#090909` with amber `#E0AF3B`. Better Design catalog tokens and materials are adapted to the existing Angular semantic controls. Inter and the existing Solar linear icons provide a consistent family across modes. Marigold's action labels use dark ink and its text links/focus use a darker accent for contrast. This keeps the chosen colors while improving readability. Warm, spacious typography suits property education; the introductory release prioritizes reading over dense portfolio tables.

New assets include an owned R mark, favicon/PWA variants, generated generic architecture photography and a shared 1200×630 social cover. No lesson or exercise images were generated.

## Initial rebrand validation (before theory import)

- Production SEO build passed: nine prerendered public routes; initial browser bundle 452.77 kB, below the existing 500 kB warning budget.
- Browser review passed for 11 routes × two themes × widths 390, 1440 and 1728: 66 renders, no horizontal overflow, broken images or copied subject content. Self-hosted Inter loaded.
- Theme switching/reload persistence, learning-path fragment links, active navigation, Ukrainian switching/persistence and obsolete Business lesson routing passed.
- Automated rendered-text contrast checks passed across 22 route/theme combinations. This is targeted evidence, not a complete accessibility certification.
- Better Design comprehension checks were completed for the introduction, individual learning paths, practice, simulator, tools, about, glossary, credits, appearance and language panels.
- Better Design measured DOM spacing at all three widths in both themes for home, curriculum, simulator and preferences. Final reports returned `completed`, with zero critical/serious findings. The keyboard-focused skip link measures 142.61×44 px. Its intentionally clipped unfocused state was excluded from visible-hit-area evidence.
- Corrected the mobile footer to an even three-column grid with minimum 44 px link targets and reduced curriculum section spacing. Remaining moderate findings concern computed auto-centering margins, the deliberate 32 px page inset versus the tool's 24 px density default, and inherited 5.6 px preference-control gaps. Screenshots were reviewed; auto margins were retained to preserve centered readable layouts.
- Canonicals, nine sitemap entries and social metadata use Real Estate. Copied native association files and unrelated social covers are excluded from web output.

Artifacts and reproducible browser scripts are in `../output/realestate-review/`. Before/after screenshots cover matching widths. `qa.json`, `contrast.json` and `spacing-complete.json` retain local evidence. The last source change after the full 66-render run only reduced curriculum top spacing; the production build and measured curriculum states were rerun afterward.

## Remaining work

Exercises, simulator, calculators, market maps, contract reviews, floor-plan builder, portfolio management and classrooms need implementation and subject content. Google sign-in inherits the shared Firebase configuration and has not been verified. No Firebase rules, native clients or public hosting were deployed. No dashboard was built, so no dashboard finalization receipt is claimed.
