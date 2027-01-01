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

Independent descending interval oracle tests 21,618 integer viewport/settings combinations plus inclusive/fractional boundaries and invalid state. Eight hosted Chromium journeys measure actual currentSrc, intrinsic dimensions, source media attributes, visible box, native touch/keyboard, draft/undo/reset, actual viewport transitions at both boundaries, archive readiness, local GET-only and overflow. Hosted pending.

## Scope & provenance

Original vector images and source. Technical reference WHATWG HTML Images. Local static assets only, no uploads, copied photography, real records, analytics, persistence or external submission. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
