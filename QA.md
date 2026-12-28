# Portfolio verification

## What was compared

The reference study covered 17 public routes across five layouts. I compared screenshots and text measurements for the main layout at desktop, tablet and phone sizes, then checked the two index layouts and both detail layouts. The reference has seven items in each collection. Ayush’s site has five case studies and five matching notes, giving 13 pages across the same five layouts.

At 1440 × 900 the menu is 320 × 60 px, the two-line hero is 174 px Archivo at weight 800, and the 200 × 228 px portrait floats around a centered anchor 20 px above the fold. At 390 × 844 the menu is 350 px wide, the hero is about 46 px, the portrait is 180 px wide, and the project, background and notes grids are single-column. The smaller menu includes the résumé and GitHub actions to keep them clear of the portrait.

## Functional checks

- Checked the generated pages for missing link targets, missing fragments, broken asset paths, duplicate main headings and missing project links. Checked the production text, markup and scripts for the reference creator’s identifiers and promotional URLs.
- Tested layout in headless Chromium at 320, 390, 768, 834, 1024, 1280 and 1440 px. Checked the home page at additional laptop and shorter phone sizes. The longest project heading initially extended into the right gutter at narrow sizes. Its scaling was corrected.
- Checked expanded and collapsed navigation, keyboard Tab and Escape, jump links, project navigation, article navigation and return links. Inspected scroll reveals, desktop, tablet and phone portrait motion, the footer and reduced-motion rendering.
- Compared the downloaded PDF with the final one-page AI/ML résumé. Checked the GitHub profile, all five project links and the AWS credential link. LinkedIn returned HTTP 999 to the automated request, so the supplied profile URL was preserved without independent verification.
- Checked empty-form validation and the prefilled email destination, subject, body and special characters with test input. No email was sent. The fallback address and typed message remain available when the test browser lacks an email app.

## Revision checks

I checked the portrait at widths of 320, 390, 768, 834, 1024, 1200, 1280, 1366 and 1440 pixels. I checked the idle animation, the forward and reverse turn, and clearance between the settled portrait, menu and bio text. I tested the system reduced-motion setting separately. The motion preview shows a scripted five-second scroll through the actual mobile page.

The home gallery shows SwasthyaConnect, CERTIFY, BhaavAI and CodePilot AI. The full index also retains ScamIntelli. The project tests verify screenshot references, the live prototype URL and the seven-row analysis panel. No webcam image appears in the panel.

## Boundaries

Testing used Chromium viewport emulation, with no physical iOS or Android device tests. The contact form relies on a mail application and does not collect messages on a server. The technical notes are original explanations of documented work. They are not presented as prior publications. The project gallery uses the live SwasthyaConnect site, two GitHub screenshots and a recreated BhaavAI analysis panel. Numbers and names visible within the demo interfaces are sample UI content, not verified portfolio achievements. Illustrations, animation timing, content length, footer text and mobile placement of the floating actions differ from the reference. The private preview is separate from public hosting.

The provided server was used for browser testing. The managed browser disallows opening local files through the file protocol, so directly double-clicking an extracted HTML file was not tested. Use HTTP for local or public hosting.
