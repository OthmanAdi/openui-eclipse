# Where did the Sun go?

An illustrated eclipse experiment for a child and a curious adult. The lighthouse at Alder Bay and the clock tower at Bell Hill see different skies under one moving Moon. A tabletop and a street-level observation page are composed by the official OpenUI Lang React renderer.

## Try it

1. Compare the two reference skies. Both show the same initial Moon position, with a larger apparent Moon.
2. Place the observer in a town. Drag the Moon on the alignment table or move the Moon position slider with arrow keys. The reference postcards stay fixed so you can make a prediction.
3. Choose None, Partial, Total or Annular and reveal the street. Switch towns or scrub the Moon to explore the live overlap.
4. To see an annular eclipse, use **Model settings** to select a smaller apparent Moon. Align the Moon at 0 u for Alder Bay or +38 u for Bell Hill.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm ci
npm test
npm run dev
```

For a production preview, run `npm run build` and `npm run preview -- --port 4617`. The app uses relative asset paths and can be served under a static subdirectory.

## What OpenUI generates

Two real inference calls to a local Ollama model produced the programs in [the captures folder](captures). Each file includes the actual prompt, model identifier, reported generation timestamp, raw response, and the validated program. The capture script strips surrounding whitespace and an optional final prose period. The runtime replays those programs with `@openuidev/react-lang` and shows their source under **OpenUI model replay**.

The model composes `Desk` with `TwinSkies` and `PredictionPad` for the tabletop, or with `StreetScene` and `StreetControls` for the reveal. Those components share the observer, current Moon position and prediction through React context. User controls work offline after load. The published frontend makes no model calls.

To regenerate the two responses locally, start Ollama with `qwen2.5:3b` available, then run `npm run capture`. Optional environment variables are `OLLAMA_URL` and `ECLIPSE_MODEL`. The script rejects unexpected component arrangements.

## Geometry

This is a one-dimensional toy trajectory with circular apparent discs. A town shifts the Moon's apparent center from the Sun by `position − townPin` synthetic units. The Sun has a radius of 28 units. The two Moon sizes have radii of 31 and 21 units. The overlap uses the circle intersection area divided by the apparent solar disc area. The drawing exaggerates scales and sky brightness for the experiment. It does not predict an astronomical event.

## Verification

Six Node tests cover totality, internal and external tangency, annularity, partial coverage against a known analytic lens area, symmetry, monotonicity, city parallax and invalid values. To run the production browser checks, start the preview and run `npm run test:browser`; an optional first argument overrides the preview URL. Checks run in Edge by default. Set `BROWSER_CHANNEL=chrome` for installed Chrome. Browser checks cover desktop and mobile layouts, prediction, reveal, the draggable Moon, city switching, scrubbing, and annularity. Screenshots appear under `qa/`.
