# Test strategy

Independent descending integer interval oracle checks 21,618 viewport/settings combinations, fractional boundary and invalid inputs. Eight actual Chromium journeys verify native currentSrc, intrinsic dimensions, source media/srcset and actual image box at four widths×two motion settings. Resize exactly at and beyond both thresholds, test draft/undo/reset, touch/keyboard and archive navigation, local GET-only and overflow. 

## Verified evidence — 2027-01-01 UTC

Corrected source tested: `70da41cafc26df4fd51c250c761a46e9549f34f5`.

| Gate | Observed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/picture-variant-proof-studio/actions/runs/53188777966) | Passed; verify job 164709041948, deploy job 164709279005 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × both motion preferences; actual viewport transitions included |
| [CodeQL](https://github.com/brajesh31-dev/picture-variant-proof-studio/actions/runs/53188778352) | JavaScript/TypeScript and Actions analyses passed and uploaded |
| Additional oracle | 86,472 viewport/settings cases and 432,144 independent assertions over source choice, dimensions and ordering |

## Corrections before acceptance

The first hosted browser run detected stale viewport text after a resize within a band where the selected native file remained the same. The readiness wait was strengthened to require the exact viewport, expected/actual file and intrinsic-size receipts, while retaining all original assertions. The corrected browser fixtures passed. CodeQL subsequently flagged one high-severity source-assignment finding. A source-only correction restricted both native source paths and the fallback image to fixed local assets, preserving the actual picture selection. The rerun passed and GitHub marked alert #1 **Fixed** by commit `70da41c`, not dismissed or suppressed. No test assertions were removed.

## Actual deployed browser journey

The corrected public bench was opened directly at a measured 1363 CSS-pixel viewport. Orbit selected orbit-wide.svg with actual intrinsic dimensions 960×420 and source rules 480/840. Changing the draft to Steps and 600/1000 did not mutate the applied source. Apply selected steps-wide.svg and committed both exact media conditions; Undo restored Orbit and 480/840. The displayed viewport, expected file, actual currentSrc and measured natural size agreed. The wide blue/magenta artwork and integrated toolbar were visually inspected. No application-origin console errors or root overflow occurred. The hosted browser journeys separately exercised all three bands and exact inclusive boundaries at multiple real viewport widths.

Observed GitHub counts: zero open dependency vulnerability, malware, code-scanning and secret-scanning alerts; one previously detected CodeQL finding fixed, main branch only, zero open pull requests/issues. These are observations, not security certification.

## Reproduce checks

Run `npm test` and use the pinned development-only browser test runner documented in README. With `CHROMIUM_PATH` pointing to Chromium, run `npm run test:browser`. Fixtures select actual local image resources, validate measured viewport/source receipts, source media attributes, resize at boundary and boundary+1, native keyboard/touch, Undo/Reset, archive readiness and responsive root fit. No external input or data exchange is needed.
