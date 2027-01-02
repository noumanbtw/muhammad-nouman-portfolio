# Muhammad Nouman — Android App Developer Portfolio

Static portfolio website showcasing three free, ad-free, no-tracking Android apps by Muhammad Nouman:

1. **Caliber v11.4** — Creator, Media & Privacy Studio with **84 quality tools** (most offline) and a smart parallel batch & whole-account video downloader (`yt-dlp` Nightly + `FFmpeg` + `aria2c` 16×). Source: https://github.com/muhammadnoumanfb-create/caliber-app
2. **Pico** — 100% offline on-device `llama.cpp` AI chat inside a translucent Glass UI workspace with 20 verified GGUF presets and confirmation-first Agent Tools.
3. **ClipPulse v2.3** — Free online vertical Clip Studio powered by your own Gemini API key with embedded `yt-dlp` link engine, face-tracking, and auto captions. Source: https://github.com/muhammadnoumanfb-create/clippulse-app

## Contact

- Email: `noumanbtw@gmail.com`
- WhatsApp: https://wa.me/923363745165
- GitHub: https://github.com/noumanbtw

## Design & Deployment

This repository contains pure static files (`index.html` at the root) with self-hosted open-license webfonts under `shared/fonts/` and zero build steps required. Design: **Design 5 — Minimal Luxury** (alabaster gallery palette, `Homemade Apple`, `Source Serif 4`, `Fira Sans`, and `Source Code Pro`, zero WebGL/canvas) with a lightweight, skippable ~1.5s top-50dvh half-screen black & white radial web spider-drop intro (`shared/intro.js`, `shared/intro.css`, `mn-intro-seen-v7` flag, `?intro=1` replay override — lower half of the page stays visible with faint continuing web lines; skipped for returning or reduced-motion visitors). Ready for Netlify (publish directory: `.`, build command: none) and Cloud Run static serving.
