# Web Developer Build & QA Checklist

**Project / Repo:** Drift E-bike Web Dev Team  
**Date / Sprint:** November 2026 \- GIT 450/550

---

## 1\. Setup & Planning

- [x] **Verify Git & Editor end-to-end flow:** Initialize repository, edit in VS Code, commit changes, push, and verify files render on GitHub.  
- [x] **Audit content inventory & asset status:** Verify format, source, and status (ready, missing, duplicate, outdated, risky) for all page items.  
  - **Status Note:** Incomplete — Several pages contain unfinished placeholder copy and copy-paste mismatches: `index.html` still has `[XX] mi`, `[X] days of commuting`, `[X] hrs`, and `at [X] locations around [City]`; `bikes.html` has `[Dynamic price]`; `test-ride.html` has a spacing typo (`yourDrift`); and `city_bikes.html` / `utility_bikes.html` retain the `"Built For the Trail"` eyebrow and mountain-bike `alt` text alongside base prices (\$870 and $1,075)thatdonotmatchthepre-selectedconfiguratorradiobuttons($1,070).  
- [x] **Define testable acceptance criteria:** Set clear pass/fail targets for responsive layout, accessibility, browser support, performance, and SEO.  
- [x] **Verify code against MDN:** Cross-check with MDN docs, browser compatibility tables, and live browser tests.

## 2\. Semantic HTML & Structure

- [x] **Check landmarks and heading hierarchy:** Use one `<main>` tag, label multiple `<nav>` regions with `aria-label`, and keep `h1`–`h6` sequential.  
  - **Status Note:** Incomplete — On `customize.html`, `city_bikes.html`, `mountain_bikes.html`, and `utility_bikes.html`, `<h2>Price Breakdown</h2>` is nested inside the `<h2>Customize Your E-Bike</h2>` section rather than using an `<h3>`. 
- [x] **Audit links and buttons for semantic accuracy:** Use real `<a href="...">` tags for navigation and ensure all links/buttons have descriptive text out of context.  
- [x] **Validate form labels, instructions, and errors:** Match `<label for="...">` to input IDs; verify required indicators, error messages, and keyboard submission.  
- [x] **Structure data tables properly:** Include `<caption>`, `<th scope="col|row">` headers, logical reading order, and responsive overflow handling.

## 3\. CSS, Layout & Responsiveness

- [x] **Verify CSS cascade layers and organization:** Keep reset, base, layout, components, and utilities easy to locate without duplicating large CSS blocks.  
- [x] **Test interactive element states:** Verify `:hover`, `:focus-visible`, `[aria-current="page"]`, and disabled styles in the browser.    
- [x] **Check fluid layouts across narrow, medium, and wide viewports:** Confirm grid structures and content-driven breakpoints adapt cleanly without visual regressions.  
- [x] **Run 200% zoom and 320px width reflow test:** Confirm content reflows without unintended horizontal scrolling (except allowable wide data tables).  
- \[NA\] **Test container queries, `@supports`, and user preferences:** Check components in varying parent widths, verify single-column fallbacks, and test `prefers-reduced-motion`.  
  - **Status Note:** Marked N/A for `@container` queries and `@supports` rules (not used in `style.css`).
- [x] **Inspect print stylesheet (`@media print`):** Open Print Preview to verify readable paper/PDF output without nav bars or unnecessary layout clutter.

## 4\. Media, Fonts & Embeds

- [x] **Optimize responsive images and prevent layout shifts:** Use modern formats (WebP/AVIF/SVG), `srcset`/`sizes`, `<picture>`, and explicit `width`/`height` or `aspect-ratio`.  
  - **Failure Note:** Fails — None of the `<img>` tags across the HTML pages (`index.html`, `learn.html`, `customize.html`, `bikes.html`, `city_bikes.html`, `mountain_bikes.html`, `utility_bikes.html`, `test-ride.html`) include explicit `width` and `height` HTML attributes to reserve layout space before images load, creating Cumulative Layout Shift (CLS) risk.  
- [x] **Stress-test fluid typography and font fallbacks:** Test `clamp()` tokens at 200% zoom with long text; ensure fallback fonts prevent severe layout shifts.  
- [x] **Audit SVGs, audio/video, and third-party embeds:** Set `aria-hidden="true"` on decorative SVGs; verify captions, transcripts, `<iframe>` titles, and fallback links.  
  - **Failure Note:** Fails — The promotional `<video>` element on `index.html` (`videos/the-everyday-ride.mp4`) is missing a `<track kind="captions" ...>` element, leaving deaf and hard-of-hearing users without synchronized captions.  
- [x] **Test media delivery under slow-network throttling:** Simulate slow connections in browser DevTools to catch oversized payloads and font loading bottlenecks.

## 5\. Accessibility & Keyboard Audit

- [x] **Run manual keyboard-only navigation sweep:** Navigate using Tab, Shift+Tab, Enter, Space, and Escape; verify skip links and eliminate keyboard traps.  
- [x] **Check focus visibility and color contrast:** Ensure `:focus-visible` indicators are not obscured by sticky headers and text/UI contrast meets minimums.  
- [x] **Run text-spacing stress test:** Increase line height, letter spacing, and word spacing to ensure text never clips, overlaps, or truncates.  
- [x] **Run automated scanner & inspect Accessibility Tree:** Run Lighthouse/axe alongside a screen reader or browser Accessibility Tree check to catch missed issues.  


## 6\. SEO, Metadata & Discoverability

- [x] **Verify unique page titles, meta descriptions, and Open Graph tags:** Inspect rendered `<head>` source to confirm `og:title`, `og:image`, canonical URLs, and robots tags match visible content.  
  - **Failure Note:** Fails — `bikes.html`, `city_bikes.html`, `mountain_bikes.html`, and `utility_bikes.html` all share a duplicate `<title>` (`Drift Electric Bikes | Products Page`); six pages share the identical generic prototype `<meta name="description">`; and none of the HTML pages include Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) or `<link rel="canonical">` tags.  
- [NA] **Validate JSON-LD structured data & image metadata:** Test Schema.org scripts with Rich Results Test; verify descriptive image filenames and accurate `alt` attributes.  


## 7\. Pre-Launch & Deployment

- [x] **Validate HTML and CSS with W3C tools:** Run pages through W3C Nu HTML Checker and W3C CSS Validator; document any intentional exceptions.  
- [x] **Audit all internal, external, email, and asset paths:** Click and verify primary navigation, content links, downloadable files, and media paths on the live build.    
- [x] **Run live deployment, cross-browser, and Lighthouse checks:** Verify HTTPS assets on the live URL, test in at least two browsers (e.g., Chrome & Firefox), and log fixes.

---

### Daily Workflow Rhythm

- **During active coding (Sections 2–4):** Keep browser DevTools open to verify semantics, responsive reflow, and asset sizing as you build each component.  
- **Before committing/pushing (Sections 5–6):** Perform a quick 5-minute keyboard tab-through and inspect your `<head>` tags before pushing to GitHub.  
- **Before launch or submission (Section 7):** Run formal W3C validators, Lighthouse diagnostics, and cross-browser sweeps on your live URL, logging any fixes.