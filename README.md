# Picture Variant Proof Studio

An independent original visual art-direction gallery and genuine native HTML picture source-selection workbench.

![Original locally hosted variant composition](site/art/cover.svg)

## Interaction

Choose Orbit or Steps, then narrow max viewport (400,480,600 CSS px) and middle max viewport (700,840,1000 CSS px). Apply commits the source rules, Undo restores up to20 configurations, Reset restores Orbit 480/840. Resize the actual browser viewport to observe native image selection. Four archive presets offer alternate thresholds.

| Band | Actual original resource | Intrinsic dimensions |
| --- | --- | --- |
| width ≤ narrow | narrow composition | 320×420 |
| narrow < width ≤ middle | middle composition | 600×400 |
| width > middle | wide fallback composition | 960×420 |

All six images are genuinely distinct original geometric compositions, not cropped copies. Each study rearranges its shapes for different aspect and space.

## Native selection

```mermaid
flowchart LR
 A[Applied media thresholds] --> B[Native picture/source]
 C[Actual viewport] --> B
 B --> D[Browser resource]
 D --> E[currentSrc and intrinsic dimensions]
 C --> F[Independent expected resource]
 A --> F
 E --> G[Agreement receipt]
 F --> G
```

Two ordered source elements use inclusive max-width conditions and local srcset files; fallback img supplies the wide variant. Browser chooses first matching source. The model predicts independently; it does not choose or assign actual selected resource. currentSrc and natural dimensions are measured browser properties. Receipt waits through asynchronous image selection; displayed image dimensions may differ from intrinsic dimensions. No density variant selection or network-performance claim.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent descending interval oracle tests 21,618 integer viewport/settings combinations plus inclusive/fractional boundaries and invalid state. Eight hosted Chromium journeys measure actual currentSrc, intrinsic dimensions, source media attributes, visible box, native touch/keyboard, draft/undo/reset, actual viewport transitions at both boundaries, archive readiness, local GET-only and overflow. The actual [Pages workflow 53188777966](https://github.com/brajesh31-dev/picture-variant-proof-studio/actions/runs/53188777966) passed both model suites and eight browser journeys at the corrected source commit `70da41cafc26df4fd51c250c761a46e9549f34f5`. [CodeQL](https://github.com/brajesh31-dev/picture-variant-proof-studio/actions/runs/53188778352) successfully analyzed JavaScript/TypeScript and Actions. The previously reported security finding was verified fixed by the source correction. See [verification evidence](docs/TESTING.md).

## Scope & provenance

Original vector images and source. Technical reference WHATWG HTML Images. Local static assets only, no uploads, copied photography, real records, analytics, persistence or external submission. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Open the responsive source bench

[Live source bench](https://brajesh31-dev.github.io/picture-variant-proof-studio/bench.html) · [Original contact sheets](https://brajesh31-dev.github.io/picture-variant-proof-studio/work.html)

The cream editorial sheet uses blue and magenta geometric plates. The wide image stage sits below an integrated native form rather than inside a grid of unrelated cards. Orbit and Steps each have their own narrow, middle and wide original vector composition; the image is not simply stretched or cropped from one large file.

1. Orbit with thresholds 480 and 840 starts with a matching native fallback on a wide desktop viewport (960 × 420 intrinsic pixels). The receipt distinguishes model expectation, actual currentSrc and actual intrinsic image dimensions.
2. Select Steps, narrow threshold 600 and middle threshold 1000. The displayed image and applied source declarations remain Orbit until Apply rules.
3. Apply to commit the new native picture sources. Resize your own browser if desired: the first inclusive max-width rule chooses the narrow composition; the second chooses middle; the fallback image supplies wide. Intrinsic dimensions belong to the selected source, not the displayed CSS box.
4. Undo restores the previous source definitions and image; Reset restores Orbit and the original thresholds. Archive presets provide several starting arrangements without uploading anything.

## Native behavior and limits

The model and browser have intentionally different responsibilities. The model predicts an expected file from the measured viewport and applied bounded settings; the HTML picture element selects the actual file. Agreement is checked only after the browser finishes changing the resource and refreshing the receipt. A changed viewport within the same band can leave the selected image untouched, so synchronization also considers the current viewport receipt.

Image paths are fixed, repository-owned local resources selected by a constrained study choice. The interface does not accept arbitrary URLs, HTML, source expressions, uploads or photography. These small art-directed SVGs are original geometric illustrations, not performance or comprehensive image-selection recommendations. There is no density selection test, real user data, tracking or persistent customization. The technical reference is the [HTML image standard](https://html.spec.whatwg.org/multipage/images.html).

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Bounded expected source-selection interval model |
| `site/app.mjs` | Native picture rule updates using fixed local assets and measured receipt |
| `site/bench.html` | Native picture, source settings and receipt |
| `site/work.html` | Original contact sheets and preset links |
| `site/art/` | Six distinct art-directed variants, cover, specimen and mark |
| `tests/model.test.mjs` | Independent bounded source-selection oracle |
| `tests/browser.cjs` | Real browser viewport transitions, actual image dimensions and reversible source state |

[Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
