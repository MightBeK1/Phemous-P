# Portfolio edition review

## Editorial changes

The previous edition used an online lore post and a community wiki as research material. This edition removes the extended retelling, dialogue references and inherited descriptive prose. It offers new observations about player movement, architecture, combat timing and the use of space. The two games provide the subjects and names. This is independent fan commentary, not official documentation or an exhaustive guide.

## Technical changes

The original CSS and all page routes remain in place. Search handles a destination on the current page without a reload. Journal recovery requires a user action and checks that a local backup succeeded before starting again. The tab icon is a simple inline letter P. The browser smoke test reads SVG labels using textContent.

## Fonts

- Cinzel Medium and Bold — The Cinzel Project Authors, 2020. See [OFL-Cinzel.txt](../fonts/OFL-Cinzel.txt).
- Cinzel Decorative Bold — Natanael Gama, 2012. See [OFL-CinzelDecorative.txt](../fonts/OFL-CinzelDecorative.txt).
- EB Garamond Medium, Semibold and Italic — The EB Garamond Project Authors, 2017. See [OFL-EBGaramond.txt](../fonts/OFL-EBGaramond.txt).

## Browser checks

With Python Playwright and Chromium installed, run `python tests/browser_smoke.py` from a disposable working copy. Set the CHROMIUM environment variable to use a system Chromium executable. The test serves the site on loopback and writes four local screenshots under docs.

The release review also checks 1920, 1366, 768, 390 and 360 pixel viewport widths in Chromium. Viewport simulations do not establish behaviour on every physical device. Journal recovery depends on available browser storage.
